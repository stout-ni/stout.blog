"use client";

import React from "react";

import { useFrame } from "@react-three/fiber";
import { type MotionValue, useMotionValue, useTransform } from "motion/react";
import * as THREE from "three";

export const useWhaleMotion = ({
  targetRef,
  actions,
  scrollProgressMotion,
  baseScale = 0.18,
}: {
  targetRef: React.RefObject<THREE.Group | null>;
  actions: Record<string, THREE.AnimationAction | null>;
  scrollProgressMotion?: MotionValue<number>;
  baseScale?: number;
}) => {
  const fallbackMotion = useMotionValue(0);
  const progress = scrollProgressMotion ?? fallbackMotion;

  // Timeline stage mappings:
  // Stage 1 (0 to 100vh -> progress 0.0 to 0.5): Head turns from left to top, scales up (1.0 -> 1.4x)
  // Stage 2 (100vh to 200vh -> progress 0.5 to 1.0): Swims up off-screen, scales down (1.4x -> 0.55x)
  const scaleRatio = useTransform(progress, [0, 0.5, 1], [1.0, 1.4, 0.55]);

  // Position tracks (X = horizontal drift, Y = vertical ascent, Z = depth)
  const posX = useTransform(progress, [0, 0.5, 1], [0.0, -0.2, 0.1]);
  const posY = useTransform(progress, [0, 0.5, 0.85, 1], [0.0, 0.35, 2.2, 4.8]);
  const posZ = useTransform(progress, [0, 0.5, 1], [0.0, 0.25, -1.8]);

  // Rotation tracks (Orienting from base idle [0, -Math.PI/2, 0] to upward banking angles)
  const rotX = useTransform(progress, [0, 0.5, 1], [0, -Math.PI / 2 + 0.15, -Math.PI / 2]);
  const rotY = useTransform(progress, [0, 0.5, 1], [0, 0.45, 0.2]);
  const rotZ = useTransform(progress, [0, 0.5, 1], [0, 0.28, 0.1]);

  // Smoothing buffers for continuous fluid inertia
  const smoothPos = React.useRef(new THREE.Vector3(0, 0, 0));
  const smoothRot = React.useRef(new THREE.Euler(0, -Math.PI / 2, 0, "YXZ"));
  const smoothScale = React.useRef(1.0);
  const prevScroll = React.useRef(0);
  const scrollVelocity = React.useRef(0);

  useFrame((state, delta) => {
    if (!targetRef.current) return;

    const t = state.clock.getElapsedTime();
    const currentProgress = progress.get();

    // 1. Calculate smoothed scroll velocity for velocity-responsive propulsion
    const rawVel = Math.abs(currentProgress - prevScroll.current) / Math.max(delta, 0.001);
    prevScroll.current = currentProgress;
    scrollVelocity.current = THREE.MathUtils.damp(scrollVelocity.current, rawVel, 3.5, delta);

    // Dynamic swim frequency: accelerates naturally during active scrolling
    const swimSpeed = 1.3 + scrollVelocity.current * 1.6;
    const swimPhase = t * swimSpeed;

    // 2. Biomechanical Cetacean Undulations:
    // Dorsoventral vertical heave (harmonic up-and-down fluke motion)
    const heave = Math.sin(swimPhase) * (0.05 + scrollVelocity.current * 0.08);
    // Pitch wave (leads heave by 90deg for organic propulsion)
    const pitchWave = Math.cos(swimPhase) * (0.04 + scrollVelocity.current * 0.06);
    // Lateral yaw & roll banking sway
    const yawSway = Math.sin(swimPhase * 0.5) * 0.035;
    const rollSway = Math.cos(swimPhase * 0.5) * 0.04;

    // 3. Target values from Motion keyframes
    const targetScale = scaleRatio.get();
    const targetX = posX.get() + yawSway;
    const targetY = posY.get() + heave;
    const targetZ = posZ.get();

    const targetRotX = rotX.get() + pitchWave;
    const targetRotY = -Math.PI / 2 + rotY.get() + yawSway;
    const targetRotZ = rotZ.get() + rollSway;

    // 4. Fluid Water Inertia / Viscous Resistance Damping
    smoothScale.current = THREE.MathUtils.damp(smoothScale.current, targetScale, 4.0, delta);
    smoothPos.current.x = THREE.MathUtils.damp(smoothPos.current.x, targetX, 3.8, delta);
    smoothPos.current.y = THREE.MathUtils.damp(smoothPos.current.y, targetY, 3.8, delta);
    smoothPos.current.z = THREE.MathUtils.damp(smoothPos.current.z, targetZ, 3.8, delta);

    smoothRot.current.x = THREE.MathUtils.damp(smoothRot.current.x, targetRotX, 3.5, delta);
    smoothRot.current.y = THREE.MathUtils.damp(smoothRot.current.y, targetRotY, 3.5, delta);
    smoothRot.current.z = THREE.MathUtils.damp(smoothRot.current.z, targetRotZ, 3.5, delta);

    // Apply synchronized transforms to the 3D target
    targetRef.current.scale.setScalar(baseScale * smoothScale.current);
    targetRef.current.position.copy(smoothPos.current);
    targetRef.current.rotation.set(smoothRot.current.x, smoothRot.current.y, smoothRot.current.z, "YXZ");

    // 6. Velocity-Responsive Tail Fluke Speed
    const actionKey = Object.keys(actions)[0];
    const activeAction = actions[actionKey];
    if (activeAction) {
      const targetTimeScale = THREE.MathUtils.clamp(0.85 + scrollVelocity.current * 0.9, 0.75, 2.4);
      activeAction.timeScale = THREE.MathUtils.damp(activeAction.timeScale, targetTimeScale, 3.0, delta);
    }
  });
};
