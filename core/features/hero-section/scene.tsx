"use client";

import React from "react";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

import { AsciiDitherEffect } from "./effect";
import { Whale } from "./whale";

import type { MotionValue } from "motion/react";

const AdaptiveCameraController = () => {
  const { camera, size } = useThree();

  useFrame((_, delta) => {
    const aspect = size.width / Math.max(size.height, 1);
    // Base distance is 4.8 on standard desktop, stepping back adaptively on narrower/mobile screens
    const baseZ = Math.max(4.8, 4.4 / Math.max(aspect, 0.4));
    if (Math.abs(camera.position.z - baseZ) < 0.0005) return;

    camera.position.z = THREE.MathUtils.damp(camera.position.z, baseZ, 4, delta);
    camera.position.x = 0;
    camera.position.y = 0;
    camera.lookAt(0, 0, 0);
  });

  return null;
};

export const Scene = ({
  active = true,
  scrollProgressMotion,
  onReady,
}: {
  active?: boolean;
  scrollProgressMotion?: MotionValue<number>;
  onReady?: () => void;
}) => {
  const pointerRef = React.useRef<[number, number]>([0.5, 0.5]);
  const isHoveredRef = React.useRef(false);

  const handlePointerMove = React.useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    const width = event.currentTarget.clientWidth;
    const height = event.currentTarget.clientHeight;
    if (width <= 0 || height <= 0) return;

    const x = event.nativeEvent.offsetX / width;
    // Invert Y to match WebGL UV coordinates (origin at bottom-left)
    const y = 1.0 - event.nativeEvent.offsetY / height;

    pointerRef.current[0] = x;
    pointerRef.current[1] = y;
  }, []);

  const handlePointerLeave = React.useCallback(() => {
    isHoveredRef.current = false;
  }, []);

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 4.8], fov: 45, near: 0.1, far: 100 }}
      dpr={[1, 2]}
      gl={{ alpha: true, powerPreference: "high-performance" }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 8, 5]} intensity={2} />
      <directionalLight position={[-5, -2, -3]} intensity={0.5} color="#94a3b8" />
      <directionalLight position={[0, 4, -6]} intensity={1} color="#f59e0b" />
      <pointLight position={[0, 0, 3]} intensity={1} color="#ffffff" />

      <AdaptiveCameraController />

      <React.Suspense fallback={null}>
        <Whale scrollProgressMotion={scrollProgressMotion} isHoveredRef={isHoveredRef} onLoaded={onReady} />
      </React.Suspense>
      <AsciiDitherEffect pointerRef={pointerRef} isHoveredRef={isHoveredRef} cellSize={8} />
    </Canvas>
  );
};
