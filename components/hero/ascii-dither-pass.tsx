"use client";

import { useEffect, useMemo, useRef } from "react";

import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

import { ASCII_CHARS, createAsciiAtlasTexture } from "./ascii-atlas";

export interface AsciiDitherPassProps {
  mousePos: React.RefObject<{ x: number; y: number }>;
  isHovered: React.RefObject<boolean>;
  cellSize?: number;
}

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D tDiffuse;
  uniform sampler2D tAscii;
  uniform float uCharCount;
  uniform vec2 uResolution;
  uniform vec2 uCellSize;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform float uHoverRadius;
  uniform vec3 uBgColor;
  uniform vec3 uBaseColor;
  uniform vec3 uAmberColor;
  uniform float uDitherStrength;

  varying vec2 vUv;

  // 8x8 Bayer Matrix Dithering
  float bayer8x8(vec2 pos) {
    int x = int(mod(pos.x, 8.0));
    int y = int(mod(pos.y, 8.0));
    
    // Bayer 8x8 matrix lookup values normalized 0..63
    int index = x + y * 8;
    
    int table[64] = int[64](
       0, 32,  8, 40,  2, 34, 10, 42,
      48, 16, 56, 24, 50, 18, 58, 26,
      12, 44,  4, 36, 14, 46,  6, 38,
      60, 28, 52, 20, 62, 30, 54, 22,
       3, 35, 11, 43,  1, 33,  9, 41,
      51, 19, 59, 27, 49, 17, 57, 25,
      15, 47,  7, 39, 13, 45,  5, 37,
      63, 31, 55, 23, 61, 29, 53, 21
    );

    return float(table[index]) / 64.0 - 0.5;
  }

  void main() {
    // Screen pixel coordinates
    vec2 screenPixel = vUv * uResolution;

    // Cell grid coordinates and local UV within the cell
    vec2 cellCoord = floor(screenPixel / uCellSize);
    vec2 cellCenterPixel = (cellCoord + 0.5) * uCellSize;
    vec2 cellCenterUv = cellCenterPixel / uResolution;
    vec2 localUv = mod(screenPixel, uCellSize) / uCellSize;

    // Sample color at center of cell
    vec4 sceneColor = texture2D(tDiffuse, cellCenterUv);

    // Compute perceived luminance (Rec. 709)
    float lum = dot(sceneColor.rgb, vec3(0.2126, 0.7152, 0.0722));

    // Apply Bayer 8x8 dithering
    float dither = bayer8x8(floor(screenPixel)) * uDitherStrength;
    float ditheredLum = clamp(lum + dither, 0.0, 0.999);

    // Quantize into ASCII character index
    float charIndex = floor(ditheredLum * uCharCount);

    // Sample ASCII texture atlas
    vec2 asciiUv = vec2(
      (charIndex + localUv.x) / uCharCount,
      1.0 - localUv.y
    );
    vec4 asciiSample = texture2D(tAscii, asciiUv);
    float charAlpha = asciiSample.r;

    // If luminance is virtually pitch black background and no dither trigger
    if (lum < 0.005) {
      charAlpha = 0.0;
    }

    // Cursor distance calculation in normalized aspect-corrected space
    vec2 aspectCorrect = vec2(uResolution.x / uResolution.y, 1.0);
    float mouseDist = distance(cellCenterUv * aspectCorrect, uMouse * aspectCorrect);

    // Radial hover falloff
    float hoverInfluence = smoothstep(uHoverRadius, 0.0, mouseDist) * uHover;

    // Color interpolation
    vec3 charColor = mix(uBaseColor, uAmberColor, hoverInfluence);

    // Glow boost when hovered
    charColor += uAmberColor * (hoverInfluence * 0.4);

    vec3 finalColor = mix(uBgColor, charColor, charAlpha);

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

export const AsciiDitherPass = ({ mousePos, isHovered, cellSize = 10 }: AsciiDitherPassProps) => {
  const { gl, scene, camera, size } = useThree();

  const hoverFactorRef = useRef(0);

  // Character atlas texture
  const asciiTexture = useMemo(() => {
    return createAsciiAtlasTexture(ASCII_CHARS, 64);
  }, []);

  // Fullscreen Quad Scene & Material
  const { quadScene, quadCamera, material, renderTarget } = useMemo(() => {
    const dpr = Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 2);
    const width = Math.floor(size.width * dpr);
    const height = Math.floor(size.height * dpr);

    const target = new THREE.WebGLRenderTarget(width, height, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.HalfFloatType,
    });

    const mat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        tDiffuse: { value: target.texture },
        tAscii: { value: asciiTexture },
        uCharCount: { value: ASCII_CHARS.length },
        uResolution: { value: new THREE.Vector2(width, height) },
        uCellSize: { value: new THREE.Vector2(cellSize * dpr, cellSize * dpr) },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uHover: { value: 0 },
        uHoverRadius: { value: 0.22 },
        uBgColor: { value: new THREE.Color("#080808") },
        uBaseColor: { value: new THREE.Color("#a1a1aa") },
        uAmberColor: { value: new THREE.Color("#f59e0b") },
        uDitherStrength: { value: 0.2 },
      },
      depthWrite: false,
      depthTest: false,
    });

    const qScene = new THREE.Scene();
    const qCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, mat);
    qScene.add(mesh);

    return { quadScene: qScene, quadCamera: qCam, material: mat, renderTarget: target };
  }, [asciiTexture, cellSize, size.width, size.height]);

  // Resize handler
  useEffect(() => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.floor(size.width * dpr);
    const height = Math.floor(size.height * dpr);

    renderTarget.setSize(width, height);
    material.uniforms.uResolution.value.set(width, height);
    material.uniforms.uCellSize.value.set(cellSize * dpr, cellSize * dpr);
  }, [size, cellSize, renderTarget, material]);

  // Animation frame post-processing render pass
  useFrame((_, delta) => {
    // Smooth hover transition
    const targetHover = isHovered.current ? 1.0 : 0.0;
    hoverFactorRef.current = THREE.MathUtils.damp(hoverFactorRef.current, targetHover, 8, delta);

    material.uniforms.uHover.value = hoverFactorRef.current;
    if (mousePos.current) {
      material.uniforms.uMouse.value.set(mousePos.current.x, mousePos.current.y);
    }

    // Pass 1: Render 3D Scene into Render Target
    gl.setRenderTarget(renderTarget);
    gl.render(scene, camera);

    // Pass 2: Render Post-Processing Quad to Screen
    gl.setRenderTarget(null);
    gl.render(quadScene, quadCamera);
  }, 1);

  return null;
};
