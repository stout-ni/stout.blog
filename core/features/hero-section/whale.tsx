"use client";

import React from "react";

import { Center, useAnimations, useGLTF } from "@react-three/drei";
import * as THREE from "three";

import { useWhaleMotion } from "@/core/hooks/use-whale-motion";

import type { MotionValue } from "motion/react";

const MODEL_PATH = "/whale.glb";
const BASE_SCALE = 0.15;

export const Whale = ({
  scrollProgressMotion,
  isHoveredRef,
  onLoaded,
}: {
  scrollProgressMotion?: MotionValue<number>;
  isHoveredRef: React.RefObject<boolean>;
  onLoaded?: () => void;
}) => {
  const groupRef = React.useRef<THREE.Group>(null);
  const primitiveRef = React.useRef<THREE.Group>(null);

  const { scene, animations } = useGLTF(MODEL_PATH);
  const { actions } = useAnimations(animations, groupRef);

  useWhaleMotion({
    targetRef: primitiveRef,
    actions,
    scrollProgressMotion,
    baseScale: BASE_SCALE,
  });

  React.useEffect(() => {
    onLoaded?.();
  }, [onLoaded]);

  // Auto-play model skeletal animation
  React.useEffect(() => {
    const animationName = Object.keys(actions)[0];
    const action = animationName ? actions[animationName] : null;

    if (action) {
      action.reset().fadeIn(1).play();
    }

    return () => {
      action?.fadeOut(1);
    };
  }, [actions]);

  // Override raw GLTF materials with a single shared diffuse material and dispose on unmount
  React.useEffect(() => {
    const overrideMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.35,
      metalness: 0.1,
    });

    const originalMaterials = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();

    scene.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (mesh.isMesh) {
        originalMaterials.set(mesh, mesh.material);
        mesh.material = overrideMaterial;
      }
    });

    return () => {
      originalMaterials.forEach((originalMaterial, mesh) => {
        mesh.material = originalMaterial;
      });
      overrideMaterial.dispose();
    };
  }, [scene]);

  return (
    <group
      ref={groupRef}
      onPointerEnter={(event) => {
        event.stopPropagation();
        isHoveredRef.current = true;
      }}
      onPointerLeave={() => {
        isHoveredRef.current = false;
      }}
    >
      <Center>
        <primitive ref={primitiveRef} object={scene} scale={BASE_SCALE} />
      </Center>
    </group>
  );
};

useGLTF.preload(MODEL_PATH);
