"use client";

import React from "react";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

import { DitheringEffect } from "./effect";
import { Environment } from "./environment";
import { Model } from "./model";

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

export const Scene = ({ active = true, onReady }: { active?: boolean; onReady?: () => void }) => {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 4.8], fov: 45, near: 0.1, far: 100 }}
      dpr={[1, 2]}
      gl={{ alpha: true, powerPreference: "high-performance" }}
    >
      <AdaptiveCameraController />
      <Environment />
      <React.Suspense fallback={null}>
        <Model onLoaded={onReady} />
      </React.Suspense>
      <DitheringEffect gridSize={2} pixelSizeRatio={1} />
    </Canvas>
  );
};
