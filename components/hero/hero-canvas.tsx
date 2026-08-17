"use client";

import { Suspense, useCallback, useRef } from "react";

import { Canvas } from "@react-three/fiber";

import { Scene } from "./scene";

export const HeroCanvas = () => {
  const mousePos = useRef({ x: 0.5, y: 0.5 });

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = 1.0 - (e.clientY - rect.top) / rect.height; // WebGL UV flip
    mousePos.current = { x, y };
  }, []);

  return (
    <div className="relative size-full cursor-crosshair overflow-hidden bg-[#0a0a0a]" onPointerMove={handlePointerMove}>
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 45, near: 0.1, far: 100 }}
        dpr={[1, 2]}
        gl={{
          antialias: false,
          powerPreference: "high-performance",
        }}
      >
        <Suspense fallback={null}>
          <Scene mousePos={mousePos} />
        </Suspense>
      </Canvas>
    </div>
  );
};
