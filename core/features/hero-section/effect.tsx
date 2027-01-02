"use client";

import React from "react";

import { useFrame, useThree } from "@react-three/fiber";
import { useTheme } from "next-themes";
import * as THREE from "three";

import fragmentShader from "./shaders/dither.frag.glsl";
import vertexShader from "./shaders/dither.vert.glsl";

import type { MotionValue } from "motion/react";

const THEME_PALETTES = {
  light: ["#0a2a33", "#1b6f7e", "#4fb3bf", "#b8e2e6", "#eff8f9"],
  dark: ["#0b0e1a", "#1e2a5a", "#3b6be0", "#8fd3ff", "#e6f7ff"],
} as const;

const DISPERSION_START = 0.42;
const DISPERSION_END = 0.96;

export const DitheringEffect = ({
  gridSize = 2.5,
  pixelSizeRatio = 1,
  invertColor = false,
  scrollProgressMotion,
}: {
  gridSize?: number;
  pixelSizeRatio?: number;
  invertColor?: boolean;
  scrollProgressMotion?: MotionValue<number>;
}) => {
  const { resolvedTheme } = useTheme();
  const { gl, scene, camera, size } = useThree();
  const smoothDispersionRef = React.useRef(0);

  const { quadScene, quadCamera, geometry, material, renderTarget } = React.useMemo(() => {
    const target = new THREE.WebGLRenderTarget(1, 1, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.UnsignedByteType,
    });

    const initialPalette = THEME_PALETTES.light.map((hex) => new THREE.Color(hex));

    const mat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        tDiffuse: { value: target.texture },
        uResolution: { value: new THREE.Vector2(1, 1) },
        uGridSize: { value: 2.5 },
        uPixelSizeRatio: { value: 1 },
        uInvertColor: { value: 0 },
        uDispersion: { value: 0 },
        uPalette: { value: initialPalette },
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
  }, []);

  useFrame((_, delta) => {
    const rawProgress = scrollProgressMotion?.get() ?? 0;
    const targetDispersion = THREE.MathUtils.clamp(
      (rawProgress - DISPERSION_START) / (DISPERSION_END - DISPERSION_START),
      0,
      1,
    );
    smoothDispersionRef.current = THREE.MathUtils.damp(smoothDispersionRef.current, targetDispersion, 5.0, delta);
    material.uniforms.uDispersion.value = smoothDispersionRef.current;

    // Pass 1: Render 3D scene into offscreen render target
    gl.setRenderTarget(renderTarget);
    gl.render(scene, camera);

    // Pass 2: Render Bayer dithering post-processing quad to screen
    gl.setRenderTarget(null);
    gl.render(quadScene, quadCamera);
  }, 1);

  // Keep reactive shader parameters in sync without recreating GPU resources
  React.useEffect(() => {
    material.uniforms.uPixelSizeRatio.value = pixelSizeRatio;
    material.uniforms.uInvertColor.value = invertColor ? 1 : 0;
  }, [pixelSizeRatio, invertColor, material]);

  React.useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
      renderTarget.dispose();
    };
  }, [geometry, material, renderTarget]);

  React.useEffect(() => {
    if (resolvedTheme !== "light" && resolvedTheme !== "dark") return;

    const paletteHexes = THEME_PALETTES[resolvedTheme];
    const paletteUniform = material.uniforms.uPalette.value as THREE.Color[];
    paletteHexes.forEach((hex, index) => {
      paletteUniform[index].set(hex);
    });
  }, [resolvedTheme, material]);

  // Resize handler with DPR-aware grid sizing
  React.useEffect(() => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.floor(size.width * dpr));
    const height = Math.max(1, Math.floor(size.height * dpr));

    renderTarget.setSize(width, height);
    material.uniforms.uResolution.value.set(width, height);
    material.uniforms.uGridSize.value = Math.max(1, gridSize * dpr);
  }, [size, gridSize, renderTarget, material]);

  return null;
};
