"use client";

import React from "react";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { type MotionValue, useMotionValue, useTransform } from "motion/react";
import * as THREE from "three";

import { DitheringEffect } from "./effect";
import { Environment } from "./environment";
import { Model } from "./model";

const AdaptiveCameraController = ({ scrollProgressMotion }: { scrollProgressMotion?: MotionValue<number> }) => {
  const { camera, size } = useThree();
  const fallbackMotion = useMotionValue(0);
  const progress = scrollProgressMotion ?? fallbackMotion;

  // Subtle cinematic camera perspective tracks:
  // - Pulls closer and dips slightly at closest approach so the ship fills the screen heroically
  // - Gently tilts upward as the ship sails away and exits past the top of the viewport
  const camOffsetX = useTransform(progress, [0, 0.36, 0.65, 1], [0, -0.14, 0.1, 0.2]);
  const camOffsetY = useTransform(progress, [0, 0.36, 0.65, 1], [0, -0.16, -0.05, 0.12]);
  const camOffsetZ = useTransform(progress, [0, 0.36, 0.65, 1], [0, -0.45, 0.1, 0.5]);

  const lookTargetX = useTransform(progress, [0, 0.36, 0.65, 1], [0, 0.04, -0.12, -0.25]);
  const lookTargetY = useTransform(progress, [0, 0.36, 0.65, 1], [0, 0.02, 0.35, 1.25]);
  const lookTargetZ = useTransform(progress, [0, 0.36, 0.65, 1], [0, 0.55, -0.35, -1.5]);

  const smoothLookTarget = React.useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, delta) => {
    const aspect = size.width / Math.max(size.height, 1);
    // Base distance is 4.8 on standard desktop, stepping back adaptively on narrower/mobile screens
    const baseZ = Math.max(4.8, 4.4 / Math.max(aspect, 0.4));

    const targetX = camOffsetX.get();
    const targetY = camOffsetY.get();
    const targetZ = baseZ + camOffsetZ.get();

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 3.8, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 3.8, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 3.8, delta);

    smoothLookTarget.current.x = THREE.MathUtils.damp(smoothLookTarget.current.x, lookTargetX.get(), 3.8, delta);
    smoothLookTarget.current.y = THREE.MathUtils.damp(smoothLookTarget.current.y, lookTargetY.get(), 3.8, delta);
    smoothLookTarget.current.z = THREE.MathUtils.damp(smoothLookTarget.current.z, lookTargetZ.get(), 3.8, delta);

    camera.lookAt(smoothLookTarget.current);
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
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 4.8], fov: 45, near: 0.1, far: 100 }}
      dpr={[1, 2]}
      gl={{ alpha: true, powerPreference: "high-performance" }}
    >
      <AdaptiveCameraController scrollProgressMotion={scrollProgressMotion} />
      <Environment />
      <React.Suspense fallback={null}>
        <Model scrollProgressMotion={scrollProgressMotion} onLoaded={onReady} />
      </React.Suspense>
      <DitheringEffect gridSize={2} pixelSizeRatio={1} />
    </Canvas>
  );
};
