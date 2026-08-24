"use client";

import React from "react";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

import { AsciiDitherEffect } from "./effect";
import { WhaleModel } from "./model";

import type { MotionValue } from "motion/react";

const AdaptiveCameraController = () => {
  const { camera, size } = useThree();

  useFrame((_, delta) => {
    const aspect = size.width / Math.max(size.height, 1);
    // Base distance is 4.8 on standard desktop, stepping back adaptively on narrower/mobile screens
    const baseZ = Math.max(4.8, 4.4 / Math.max(aspect, 0.4));
    camera.position.z = THREE.MathUtils.damp(camera.position.z, baseZ, 4, delta);
    camera.position.x = 0;
    camera.position.y = 0;
    camera.lookAt(0, 0, 0);
  });

  return null;
};

export const WhaleScene = ({
  scrollProgressMotion,
  onReady,
}: {
  scrollProgressMotion?: MotionValue<number>;
  onReady?: () => void;
}) => {
  const [pointer, setPointer] = React.useState<[number, number]>([0.5, 0.5]);
  const [isHovered, setIsHovered] = React.useState(false);

  const handlePointerMove = React.useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const { width, height, left, top } = e.currentTarget.getBoundingClientRect();

    const x = (e.clientX - left) / width;
    // Invert Y to match WebGL UV coordinates (origin at bottom-left)
    const y = 1.0 - (e.clientY - top) / height;

    setPointer([x, y]);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 4.8], fov: 45, near: 0.1, far: 100 }}
      dpr={[1, 2]}
      gl={{ alpha: true, powerPreference: "high-performance" }}
      onPointerMove={handlePointerMove}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 8, 5]} intensity={2} />
      <directionalLight position={[-5, -2, -3]} intensity={0.5} color="#94a3b8" />
      <directionalLight position={[0, 4, -6]} intensity={1} color="#f59e0b" />
      <pointLight position={[0, 0, 3]} intensity={1} color="#ffffff" />

      <AdaptiveCameraController />

      <React.Suspense fallback={null}>
        <WhaleModel scrollProgressMotion={scrollProgressMotion} onHoverChange={setIsHovered} onLoaded={onReady} />
      </React.Suspense>
      <AsciiDitherEffect pointer={pointer} isHovered={isHovered} cellSize={8} />
    </Canvas>
  );
};
