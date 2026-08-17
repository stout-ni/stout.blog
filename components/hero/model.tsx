"use client";

import { useEffect, useRef } from "react";

import { useAnimations, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export interface CoreModelProps {
  onHoverChange: (hovered: boolean) => void;
}

export const CoreModel = ({ onHoverChange }: CoreModelProps) => {
  const group = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF("/core.glb");
  const { actions } = useAnimations(animations, group);

  // Auto-play 'CINEMA_4D_Main' animation clip
  useEffect(() => {
    const animationName = Object.keys(actions)[0] || "CINEMA_4D_Main";
    const action = actions[animationName];

    if (action) {
      action.reset().fadeIn(0.5).play();
    }

    return () => {
      action?.fadeOut(0.5);
    };
  }, [actions]);

  // Subtle continuous rotation
  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <group
      ref={group}
      onPointerEnter={(e) => {
        e.stopPropagation();
        onHoverChange(true);
      }}
      onPointerLeave={() => {
        onHoverChange(false);
      }}
    >
      <primitive object={scene} scale={1.2} position={[0, 0, 0]} />
    </group>
  );
};

useGLTF.preload("/core.glb");
