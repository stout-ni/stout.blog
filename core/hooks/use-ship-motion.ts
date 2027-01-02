"use client";

import React from "react";

import { useFrame } from "@react-three/fiber";
import { type MotionValue, useMotionValue, useTransform } from "motion/react";
import * as THREE from "three";

interface UseShipMotionOptions {
  targetRef: React.RefObject<THREE.Group | null>;
  scrollProgressMotion?: MotionValue<number>;
}

/**
 * Choreographs the hero sailing ship across scroll progress:
 * - 0.00 -> 0.42: Turns bow into a dramatic 3/4 approach and surges close to nearly fill the viewport
 * - 0.42 -> 1.00: Stays enlarged and continues gliding forward in the frame while its dithered pixels
 *   scatter vertically and dissolve completely in the post-processing shader
 */
export const useShipMotion = ({ targetRef, scrollProgressMotion }: UseShipMotionOptions) => {
  const fallbackMotion = useMotionValue(0);
  const progress = scrollProgressMotion ?? fallbackMotion;

  // Position tracks: surges forward to fill the frame and stays centered while dispersing
  const posX = useTransform(progress, [0, 0.42, 1], [0.0, 0.06, -0.08]);
  const posY = useTransform(progress, [0, 0.42, 1], [-0.08, -0.1, -0.04]);
  const posZ = useTransform(progress, [0, 0.42, 1], [0.0, 1.55, 2.1]);

  // Scale: expands to nearly fill the screen, then continues gently enlarging as pixels scatter
  const scaleTrack = useTransform(progress, [0, 0.42, 1], [1.0, 1.38, 1.62]);

  // Heading: turns bow toward viewer (-33°) and slowly sweeps through a heroic close-up arc
  const rotY = useTransform(progress, [0, 0.42, 1], [0.0, -0.58, -1.05]);
  const rotX = useTransform(progress, [0, 0.42, 1], [0.0, -0.05, -0.02]);
  const rotZ = useTransform(progress, [0, 0.42, 1], [0.0, 0.06, 0.03]);

  // Damping buffers for fluid maritime inertia
  const smoothPos = React.useRef(new THREE.Vector3(0, -0.08, 0));
  const smoothRot = React.useRef(new THREE.Euler(0, 0, 0, "YXZ"));
  const smoothScale = React.useRef(1.0);
  const prevScroll = React.useRef(0);
  const scrollVelocity = React.useRef(0);

  useFrame((state, delta) => {
    if (!targetRef.current) return;

    const elapsed = state.clock.getElapsedTime();
    const currentProgress = progress.get();

    // Smoothed scroll speed subtly amplifies wave swell and bow pitch while sailing
    const rawVel = Math.abs(currentProgress - prevScroll.current) / Math.max(delta, 0.001);
    prevScroll.current = currentProgress;
    scrollVelocity.current = THREE.MathUtils.damp(scrollVelocity.current, Math.min(rawVel, 2.5), 3.5, delta);

    const waveBoost = 1.0 + scrollVelocity.current * 0.4;
    const heave = Math.sin(elapsed * 0.9) * 0.05 * waveBoost;
    const rollSwell = Math.sin(elapsed * 0.7) * 0.03 * waveBoost;
    const pitchSwell = Math.cos(elapsed * 0.6) * 0.02 * waveBoost;

    const targetX = posX.get();
    const targetY = posY.get() + heave;
    const targetZ = posZ.get();
    const targetScale = scaleTrack.get();

    const targetRotX = rotX.get() + pitchSwell;
    const targetRotY = rotY.get();
    const targetRotZ = rotZ.get() + rollSwell;

    // Fluid maritime damping
    smoothPos.current.x = THREE.MathUtils.damp(smoothPos.current.x, targetX, 3.8, delta);
    smoothPos.current.y = THREE.MathUtils.damp(smoothPos.current.y, targetY, 3.8, delta);
    smoothPos.current.z = THREE.MathUtils.damp(smoothPos.current.z, targetZ, 3.8, delta);

    smoothRot.current.x = THREE.MathUtils.damp(smoothRot.current.x, targetRotX, 3.6, delta);
    smoothRot.current.y = THREE.MathUtils.damp(smoothRot.current.y, targetRotY, 3.6, delta);
    smoothRot.current.z = THREE.MathUtils.damp(smoothRot.current.z, targetRotZ, 3.6, delta);

    smoothScale.current = THREE.MathUtils.damp(smoothScale.current, targetScale, 4.0, delta);

    targetRef.current.position.copy(smoothPos.current);
    targetRef.current.rotation.set(smoothRot.current.x, smoothRot.current.y, smoothRot.current.z, "YXZ");
    targetRef.current.scale.setScalar(smoothScale.current);
  });
};
