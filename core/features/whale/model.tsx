"use client";

import React from "react";

import { Center, useAnimations, useGLTF } from "@react-three/drei";
import * as THREE from "three";

import { useWhaleMotion } from "@/core/hooks/use-whale-motion";

import type { MotionValue } from "motion/react";

const MODEL_PATH = "/whale.glb";
const BASE_SCALE = 0.15;

export const WhaleModel = ({
  scrollProgressMotion,
  onHoverChange,
  onLoaded,
}: {
  scrollProgressMotion?: MotionValue<number>;
  onHoverChange: (hovered: boolean) => void;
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
    const action = actions[animationName];

    if (action) {
      action.reset().fadeIn(1).play();
    }

    return () => {
      action?.fadeOut(1);
    };
  }, [actions]);

  // Override raw GLTF materials with low metalness to ensure diffuse reflectance in ASCII shading
  React.useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        (child as THREE.Mesh).material = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          roughness: 0.35,
          metalness: 0.1,
        });
      }
    });
  }, [scene]);

  return (
    <group
      ref={groupRef}
      onPointerEnter={(e) => {
        e.stopPropagation();
        onHoverChange(true);
      }}
      onPointerLeave={() => {
        onHoverChange(false);
      }}
    >
      <Center>
        <primitive ref={primitiveRef} object={scene} scale={BASE_SCALE} />
      </Center>
    </group>
  );
};

useGLTF.preload(MODEL_PATH);
