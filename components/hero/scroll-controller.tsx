"use client";

import { useEffect, useRef } from "react";

import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export const ScrollCameraController = () => {
  const { camera } = useThree();
  const scrollYRef = useRef(typeof window !== "undefined" ? window.scrollY : 0);

  useEffect(() => {
    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useFrame((_, delta) => {
    // Scroll progress normalized over first 800px
    const maxScroll = typeof window !== "undefined" ? window.innerHeight : 800;
    const progress = Math.min(Math.max(scrollYRef.current / maxScroll, 0), 1);

    // Perspective interpolation
    // Idle: [0, 0, 4.5] looking at [0, 0, 0]
    // Scrolled: [1.2, 2.5, 3.8] looking at [0, 0.4, 0]
    const targetX = THREE.MathUtils.lerp(0, 1.2, progress);
    const targetY = THREE.MathUtils.lerp(0, 2.5, progress);
    const targetZ = THREE.MathUtils.lerp(4.5, 3.8, progress);

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 5, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 5, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 5, delta);

    const lookTargetY = THREE.MathUtils.lerp(0, 0.4, progress);
    camera.lookAt(0, lookTargetY, 0);
  });

  return null;
};
