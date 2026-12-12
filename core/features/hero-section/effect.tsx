"use client";

import React from "react";

import { useFrame, useThree } from "@react-three/fiber";
import { useTheme } from "next-themes";
import * as THREE from "three";

import fragmentShader from "./shaders/ascii-dither.frag.glsl";
import vertexShader from "./shaders/ascii-dither.vert.glsl";

const ASCII_CHARS = ["_", ".", ",", "<", "/", ">", "0"];
const FONT_FAMILY = "Geist Mono, Geist Mono Fallback, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";
const COLOR_VARIABLES = {
  baseColor: { light: "#09090b", dark: "#f4f4f5" },
  amberColor: { light: "#b45309", dark: "#fbbf24" },
};

const getAsciiAtlasTexture = (characters: string[], fontSize = 64): THREE.CanvasTexture => {
  const charWidth = fontSize;
  const charHeight = fontSize;
  const canvasWidth = charWidth * characters.length;
  const canvasHeight = charHeight;

  if (typeof document === "undefined") {
    const dummyCanvas = {} as HTMLCanvasElement;
    return new THREE.CanvasTexture(dummyCanvas);
  }

  const canvas = document.createElement("canvas");
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  ctx.font = `bold ${fontSize * 0.85}px ${FONT_FAMILY}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffff";

  characters.forEach((char, index) => {
    const x = index * charWidth + charWidth / 2;
    const y = charHeight / 2;
    ctx.fillText(char, x, y);
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.NearestFilter;
  texture.magFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;

  return texture;
};

export const AsciiDitherEffect = ({
  pointerRef,
  isHoveredRef,
  cellSize = 10,
}: {
  pointerRef: React.RefObject<[number, number]>;
  isHoveredRef: React.RefObject<boolean>;
  cellSize?: number;
}) => {
  const { resolvedTheme } = useTheme();
  const { gl, scene, camera, size } = useThree();

  const hoverFactorRef = React.useRef(0);

  const asciiTexture = React.useMemo(() => getAsciiAtlasTexture(ASCII_CHARS, 64), []);
  const { quadScene, quadCamera, geometry, material, renderTarget } = React.useMemo(() => {
    const target = new THREE.WebGLRenderTarget(1, 1, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.UnsignedByteType,
    });

    const mat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        tDiffuse: { value: target.texture },
        tAscii: { value: asciiTexture },
        uCharCount: { value: ASCII_CHARS.length },
        uResolution: { value: new THREE.Vector2(1, 1) },
        uCellSize: { value: new THREE.Vector2(cellSize, cellSize) },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uHover: { value: 0 },
        uHoverRadius: { value: 0.05 },
        uBaseColor: { value: new THREE.Color(COLOR_VARIABLES.baseColor.light) },
        uAmberColor: { value: new THREE.Color(COLOR_VARIABLES.amberColor.light) },
        uDitherStrength: { value: 0.15 },
      },
      transparent: true,
      depthWrite: false,
      depthTest: false,
    });

    const qScene = new THREE.Scene();
    const qCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quadGeometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(quadGeometry, mat);
    qScene.add(mesh);

    return { quadScene: qScene, quadCamera: qCam, geometry: quadGeometry, material: mat, renderTarget: target };
  }, [asciiTexture, cellSize]);

  useFrame((_, delta) => {
    const targetHover = isHoveredRef.current ? 1.0 : 0.0;
    hoverFactorRef.current = THREE.MathUtils.damp(hoverFactorRef.current, targetHover, 8, delta);

    material.uniforms.uHover.value = hoverFactorRef.current;
    const [pointerX, pointerY] = pointerRef.current;
    material.uniforms.uMouse.value.set(pointerX, pointerY);

    // Pass 1: Render 3D Scene into Render Target
    gl.setRenderTarget(renderTarget);
    gl.render(scene, camera);

    // Pass 2: Render Post-Processing Quad to Screen
    gl.setRenderTarget(null);
    gl.render(quadScene, quadCamera);
  }, 1);

  React.useEffect(() => {
    return () => {
      asciiTexture.dispose();
    };
  }, [asciiTexture]);

  React.useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
      renderTarget.dispose();
    };
  }, [geometry, material, renderTarget]);

  // Synchronize shader colors when light/dark theme toggles
  React.useEffect(() => {
    if (resolvedTheme !== "light" && resolvedTheme !== "dark") return;

    material.uniforms.uBaseColor.value.set(COLOR_VARIABLES.baseColor[resolvedTheme]);
    material.uniforms.uAmberColor.value.set(COLOR_VARIABLES.amberColor[resolvedTheme]);
  }, [resolvedTheme, material]);

  // Resize handler
  React.useEffect(() => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.floor(size.width * dpr));
    const height = Math.max(1, Math.floor(size.height * dpr));

    renderTarget.setSize(width, height);
    material.uniforms.uResolution.value.set(width, height);
    material.uniforms.uCellSize.value.set(cellSize * dpr, cellSize * dpr);
  }, [size, cellSize, renderTarget, material]);

  return null;
};
