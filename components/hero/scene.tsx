"use client";

import { useRef } from "react";

import { AsciiDitherPass } from "./ascii-dither-pass";
import { CoreModel } from "./model";
import { ScrollCameraController } from "./scroll-controller";

export interface SceneProps {
  mousePos: React.RefObject<{ x: number; y: number }>;
}

export const Scene = ({ mousePos }: SceneProps) => {
  const isHovered = useRef(false);

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 8, 5]} intensity={2.5} />
      <directionalLight position={[-5, -2, -5]} intensity={1.0} color="#3b82f6" />
      <pointLight position={[0, 0, 3]} intensity={1.8} color="#f59e0b" />

      {/* Model */}
      <CoreModel
        onHoverChange={(hovered) => {
          isHovered.current = hovered;
        }}
      />

      {/* Camera Scroll Controller */}
      <ScrollCameraController />

      {/* Post Processing Shader Pass */}
      <AsciiDitherPass mousePos={mousePos} isHovered={isHovered} cellSize={9} />
    </>
  );
};
