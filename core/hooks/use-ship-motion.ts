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
 * Choreographs the hero sailing ship across 3 scroll-linked phases:
 * (Model bow points along +X at rotation.y = 0, so negative rotation.y turns the bow toward +Z / viewer)
 * - 0.00 -> 0.36: Turns bow into a dramatic 3/4 approach and surges close to nearly fill the viewport
 * - 0.36 -> 0.62: Sweeps smoothly onto a departing tack while beginning to lift upward
 * - 0.62 -> 1.00: Sails into the distance while rising cleanly out past the top edge of the viewport
 */
export const useShipMotion = ({ targetRef, scrollProgressMotion }: UseShipMotionOptions) => {
  const fallbackMotion = useMotionValue(0);
  const progress = scrollProgressMotion ?? fallbackMotion;

  // Position tracks: centered full-frame close-up, then sailing away & rising past the top edge
  const posX = useTransform(progress, [0, 0.36, 0.62, 0.82, 1], [0.0, 0.06, -0.25, -0.55, -0.75]);
  const posY = useTransform(progress, [0, 0.36, 0.62, 0.82, 1], [-0.08, -0.1, 0.75, 3.6, 7.4]);
  const posZ = useTransform(progress, [0, 0.36, 0.62, 0.82, 1], [0.0, 1.55, 0.35, -2.4, -5.2]);

  // Scale: expands to nearly fill the viewport at closest approach, then shrinks into the distance
  const scaleTrack = useTransform(progress, [0, 0.36, 0.62, 0.82, 1], [1.0, 1.38, 1.02, 0.56, 0.24]);

  // Continuous starboard (-Y) turn:
  // -33° at closest point preserves full ship length & towering sails while angling the bow toward viewer,
  // then completes the arc to sail away (-235°)
  const rotY = useTransform(progress, [0, 0.36, 0.62, 0.82, 1], [0.0, -0.58, -2.15, -3.55, -4.1]);
  const rotX = useTransform(progress, [0, 0.36, 0.62, 0.82, 1], [0.0, -0.05, 0.04, 0.08, 0.06]);
  const rotZ = useTransform(progress, [0, 0.36, 0.62, 0.82, 1], [0.0, 0.06, 0.09, 0.04, 0.0]);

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

    // Taper swell amplitude as the ship recedes into the distance
    const swellScale = THREE.MathUtils.clamp(1.0 - currentProgress * 0.65, 0.25, 1.0);
    const waveBoost = 1.0 + scrollVelocity.current * 0.45;

    const heave = Math.sin(elapsed * 0.9) * 0.05 * swellScale * waveBoost;
    const rollSwell = Math.sin(elapsed * 0.7) * 0.03 * swellScale * waveBoost;
    const pitchSwell = Math.cos(elapsed * 0.6) * 0.02 * swellScale * waveBoost;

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
