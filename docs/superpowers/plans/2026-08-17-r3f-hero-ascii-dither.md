# R3F Hero Section with ASCII and Dithering Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an interactive 3D Hero section with React Three Fiber, rendering `/public/core.glb` with auto-playing animation, scroll-reactive perspective shifting, and a custom WebGL 8x8 Bayer dithering ASCII post-processing shader with cursor hover amber illumination.

**Architecture:** A client-side R3F Canvas renders `/public/core.glb` to an offscreen FBO target, which is processed by a fullscreen quad shader pass applying 8x8 Bayer matrix dithering and monospace ASCII glyph mapping from `[' ', '_', '.', ',', '<', '/', '>', '0']`. Screen-space cursor coordinates and model hover states dynamically light up ASCII characters in amber phosphor glow. Camera perspective smoothly interpolates with page scroll.

**Tech Stack:** Next.js 16, React 19, Three.js (`three`), `@react-three/fiber`, `@react-three/drei`, Tailwind CSS, Lucide React, Vitest.

## Global Constraints

- **Character Set:** Ascending luminance density `[' ', '_', '.', ',', '<', '/', '>', '0']`
- **Model Path:** `/public/core.glb`
- **Model Animation Clip:** `'CINEMA_4D_Main'`
- **Base Palette:** Background `#0a0a0a` / `#0d0d0d`, Base ASCII `#a3a3a3`
- **Hover Glow:** Amber phosphor `#ffb000` / `#f59e0b`
- **Hero Height:** Full viewport `min-h-screen`
- **SSR Safety:** Dynamic import with `ssr: false` / Suspense fallback

---

### Task 1: Install 3D & WebGL Dependencies

**Files:**

- Modify: `package.json`

**Interfaces:**

- Produces: `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei` in `package.json`

- [ ] **Step 1: Install packages**

Run: `npm install three @react-three/fiber @react-three/drei && npm install -D @types/three`

- [ ] **Step 2: Verify package.json and lockfile**

Run: `node -e "require('three'); require('@react-three/fiber'); require('@react-three/drei'); console.log('3D deps loaded successfully')"`
Expected: "3D deps loaded successfully"

- [ ] **Step 3: Commit**

```bash
git add package.json bun.lock
git commit -m "deps: add three, @react-three/fiber, and @react-three/drei"
```

---

### Task 2: ASCII Texture Atlas Generator & Unit Tests

**Files:**

- Create: `components/hero/ascii-atlas.ts`
- Create: `components/hero/ascii-atlas.test.ts`

**Interfaces:**

- Consumes: Nothing
- Produces: `createAsciiAtlasTexture(characters?: string[], fontSize?: number): THREE.CanvasTexture`, `ASCII_CHARS: string[]`

- [ ] **Step 1: Write the failing unit test**

Create `components/hero/ascii-atlas.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { ASCII_CHARS, getCharIndexForLuminance } from "./ascii-atlas";

describe("ASCII Atlas Utilities", () => {
  it("has the expected character set ordered by density", () => {
    expect(ASCII_CHARS).toEqual([" ", "_", ".", ",", "<", "/", ">", "0"]);
  });

  it("maps luminance 0.0 to 1.0 correctly to character indices", () => {
    expect(getCharIndexForLuminance(0.0, 8)).toBe(0);
    expect(getCharIndexForLuminance(0.12, 8)).toBe(0);
    expect(getCharIndexForLuminance(0.5, 8)).toBe(4);
    expect(getCharIndexForLuminance(1.0, 8)).toBe(7);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run components/hero/ascii-atlas.test.ts`
Expected: FAIL with module not found

- [ ] **Step 3: Implement `components/hero/ascii-atlas.ts`**

Create `components/hero/ascii-atlas.ts`:

```ts
import * as THREE from "three";

export const ASCII_CHARS = [" ", "_", ".", ",", "<", "/", ">", "0"];

export function getCharIndexForLuminance(luminance: number, charCount = ASCII_CHARS.length): number {
  const clamped = Math.max(0, Math.min(1, luminance));
  const index = Math.floor(clamped * charCount);
  return Math.min(index, charCount - 1);
}

export function createAsciiAtlasTexture(
  characters: string[] = ASCII_CHARS,
  fontSize = 64,
  fontFamily = "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
): THREE.CanvasTexture {
  const charWidth = fontSize;
  const charHeight = fontSize;
  const canvasWidth = charWidth * characters.length;
  const canvasHeight = charHeight;

  if (typeof document === "undefined") {
    // Return empty fallback texture on SSR
    const dummyCanvas = {} as HTMLCanvasElement;
    return new THREE.CanvasTexture(dummyCanvas);
  }

  const canvas = document.createElement("canvas");
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  ctx.font = `bold ${fontSize * 0.85}px ${fontFamily}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffff";

  characters.forEach((char, index) => {
    const x = index * charWidth + charWidth / 2;
    const y = charHeight / 2;
    ctx.fillText(char, x, y);
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.NearestFilter;
  texture.magFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;

  return texture;
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run components/hero/ascii-atlas.test.ts`
Expected: PASS (2 tests passed)

- [ ] **Step 5: Commit**

```bash
git add components/hero/ascii-atlas.ts components/hero/ascii-atlas.test.ts
git commit -m "feat: add ASCII texture atlas generator and tests"
```

---

### Task 3: ASCII & Bayer Matrix Dithering Post-Processing Shader Pass

**Files:**

- Create: `components/hero/ascii-dither-pass.tsx`

**Interfaces:**

- Consumes: `createAsciiAtlasTexture`, `ASCII_CHARS` from `components/hero/ascii-atlas.ts`
- Produces: `<AsciiDitherPass mousePos={mousePos} isHovered={isHovered} />`

- [ ] **Step 1: Implement `components/hero/ascii-dither-pass.tsx`**

Create `components/hero/ascii-dither-pass.tsx`:

```tsx
"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { ASCII_CHARS, createAsciiAtlasTexture } from "./ascii-atlas";

export interface AsciiDitherPassProps {
  mousePos: React.MutableRefObject<{ x: number; y: number }>;
  isHovered: React.MutableRefObject<boolean>;
  cellSize?: number;
}

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D tDiffuse;
  uniform sampler2D tAscii;
  uniform float uCharCount;
  uniform vec2 uResolution;
  uniform vec2 uCellSize;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform float uHoverRadius;
  uniform vec3 uBgColor;
  uniform vec3 uBaseColor;
  uniform vec3 uAmberColor;
  uniform float uDitherStrength;

  varying vec2 vUv;

  // 8x8 Bayer Matrix Dithering
  float bayer8x8(vec2 pos) {
    int x = int(mod(pos.x, 8.0));
    int y = int(mod(pos.y, 8.0));
    
    // Bayer 8x8 matrix lookup values normalized 0..63
    int index = x + y * 8;
    
    int table[64] = int[64](
       0, 32,  8, 40,  2, 34, 10, 42,
      48, 16, 56, 24, 50, 18, 58, 26,
      12, 44,  4, 36, 14, 46,  6, 38,
      60, 28, 52, 20, 62, 30, 54, 22,
       3, 35, 11, 43,  1, 33,  9, 41,
      51, 19, 59, 27, 49, 17, 57, 25,
      15, 47,  7, 39, 13, 45,  5, 37,
      63, 31, 55, 23, 61, 29, 53, 21
    );

    return float(table[index]) / 64.0 - 0.5;
  }

  void main() {
    // Screen pixel coordinates
    vec2 screenPixel = vUv * uResolution;

    // Cell grid coordinates and local UV within the cell
    vec2 cellCoord = floor(screenPixel / uCellSize);
    vec2 cellCenterPixel = (cellCoord + 0.5) * uCellSize;
    vec2 cellCenterUv = cellCenterPixel / uResolution;
    vec2 localUv = mod(screenPixel, uCellSize) / uCellSize;

    // Sample color at center of cell
    vec4 sceneColor = texture2D(tDiffuse, cellCenterUv);

    // Compute perceived luminance (Rec. 709)
    float lum = dot(sceneColor.rgb, vec3(0.2126, 0.7152, 0.0722));

    // Apply Bayer 8x8 dithering
    float dither = bayer8x8(floor(screenPixel)) * uDitherStrength;
    float ditheredLum = clamp(lum + dither, 0.0, 0.999);

    // Quantize into ASCII character index
    float charIndex = floor(ditheredLum * uCharCount);

    // Sample ASCII texture atlas
    vec2 asciiUv = vec2(
      (charIndex + localUv.x) / uCharCount,
      1.0 - localUv.y
    );
    vec4 asciiSample = texture2D(tAscii, asciiUv);
    float charAlpha = asciiSample.r;

    // If luminance is virtually pitch black background and no dither trigger
    if (lum < 0.005) {
      charAlpha = 0.0;
    }

    // Cursor distance calculation in normalized aspect-corrected space
    vec2 aspectCorrect = vec2(uResolution.x / uResolution.y, 1.0);
    float mouseDist = distance(cellCenterUv * aspectCorrect, uMouse * aspectCorrect);

    // Radial hover falloff
    float hoverInfluence = smoothstep(uHoverRadius, 0.0, mouseDist) * uHover;

    // Color interpolation
    vec3 charColor = mix(uBaseColor, uAmberColor, hoverInfluence);

    // Glow boost when hovered
    charColor += uAmberColor * (hoverInfluence * 0.4);

    vec3 finalColor = mix(uBgColor, charColor, charAlpha);

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

export const AsciiDitherPass = ({ mousePos, isHovered, cellSize = 10 }: AsciiDitherPassProps) => {
  const { gl, scene, camera, size } = useThree();

  const hoverFactorRef = useRef(0);

  // Character atlas texture
  const asciiTexture = useMemo(() => {
    return createAsciiAtlasTexture(ASCII_CHARS, 64);
  }, []);

  // Fullscreen Quad Scene & Material
  const { quadScene, quadCamera, material, renderTarget } = useMemo(() => {
    const dpr = Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 2);
    const width = Math.floor(size.width * dpr);
    const height = Math.floor(size.height * dpr);

    const target = new THREE.WebGLRenderTarget(width, height, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.HalfFloatType,
    });

    const mat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        tDiffuse: { value: target.texture },
        tAscii: { value: asciiTexture },
        uCharCount: { value: ASCII_CHARS.length },
        uResolution: { value: new THREE.Vector2(width, height) },
        uCellSize: { value: new THREE.Vector2(cellSize * dpr, cellSize * dpr) },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uHover: { value: 0 },
        uHoverRadius: { value: 0.22 },
        uBgColor: { value: new THREE.Color("#080808") },
        uBaseColor: { value: new THREE.Color("#a1a1aa") },
        uAmberColor: { value: new THREE.Color("#f59e0b") },
        uDitherStrength: { value: 0.2 },
      },
      depthWrite: false,
      depthTest: false,
    });

    const qScene = new THREE.Scene();
    const qCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, mat);
    qScene.add(mesh);

    return { quadScene: qScene, quadCamera: qCam, material: mat, renderTarget: target };
  }, [asciiTexture, cellSize, size.width, size.height]);

  // Resize handler
  useEffect(() => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.floor(size.width * dpr);
    const height = Math.floor(size.height * dpr);

    renderTarget.setSize(width, height);
    material.uniforms.uResolution.value.set(width, height);
    material.uniforms.uCellSize.value.set(cellSize * dpr, cellSize * dpr);
  }, [size, cellSize, renderTarget, material]);

  // Animation frame post-processing render pass
  useFrame((_, delta) => {
    // Smooth hover transition
    const targetHover = isHovered.current ? 1.0 : 0.0;
    hoverFactorRef.current = THREE.MathUtils.damp(hoverFactorRef.current, targetHover, 8, delta);

    material.uniforms.uHover.value = hoverFactorRef.current;
    material.uniforms.uMouse.value.set(mousePos.current.x, mousePos.current.y);

    // Pass 1: Render 3D Scene into Render Target
    gl.setRenderTarget(renderTarget);
    gl.render(scene, camera);

    // Pass 2: Render Post-Processing Quad to Screen
    gl.setRenderTarget(null);
    gl.render(quadScene, quadCamera);
  }, 1);

  return null;
};
```

- [ ] **Step 2: Commit**

```bash
git add components/hero/ascii-dither-pass.tsx
git commit -m "feat: add ASCII and Bayer matrix dithering shader pass"
```

---

### Task 4: Animated 3D Model with Raycasting & Pointer Events

**Files:**

- Create: `components/hero/model.tsx`

**Interfaces:**

- Consumes: `/public/core.glb`
- Produces: `<CoreModel onHoverChange={(hovered) => ...} />`

- [ ] **Step 1: Implement `components/hero/model.tsx`**

Create `components/hero/model.tsx`:

```tsx
"use client";

import { useAnimations, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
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
      onPointerOver={(e) => {
        e.stopPropagation();
        onHoverChange(true);
      }}
      onPointerOut={() => {
        onHoverChange(false);
      }}
    >
      <primitive object={scene} scale={1.2} position={[0, 0, 0]} />
    </group>
  );
};

useGLTF.preload("/core.glb");
```

- [ ] **Step 2: Commit**

```bash
git add components/hero/model.tsx
git commit -m "feat: add CoreModel component with auto-play animation and hover listeners"
```

---

### Task 5: Scroll Controller & Dynamic Perspective Lerper

**Files:**

- Create: `components/hero/scroll-controller.tsx`

**Interfaces:**

- Consumes: Three.js camera from R3F
- Produces: `<ScrollCameraController />`

- [ ] **Step 1: Implement `components/hero/scroll-controller.tsx`**

Create `components/hero/scroll-controller.tsx`:

```tsx
"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export const ScrollCameraController = () => {
  const { camera } = useThree();
  const scrollYRef = useRef(0);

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
```

- [ ] **Step 2: Commit**

```bash
git add components/hero/scroll-controller.tsx
git commit -m "feat: add scroll camera controller for dynamic perspective shift"
```

---

### Task 6: 3D Scene Assembly & Canvas Wrapper

**Files:**

- Create: `components/hero/scene.tsx`
- Create: `components/hero/hero-canvas.tsx`

**Interfaces:**

- Consumes: `CoreModel`, `ScrollCameraController`, `AsciiDitherPass`
- Produces: `<HeroCanvas />`

- [ ] **Step 1: Implement `components/hero/scene.tsx`**

Create `components/hero/scene.tsx`:

```tsx
"use client";

import { useRef } from "react";
import { AsciiDitherPass } from "./ascii-dither-pass";
import { CoreModel } from "./model";
import { ScrollCameraController } from "./scroll-controller";

export interface SceneProps {
  mousePos: React.MutableRefObject<{ x: number; y: number }>;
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
```

- [ ] **Step 2: Implement `components/hero/hero-canvas.tsx`**

Create `components/hero/hero-canvas.tsx`:

```tsx
"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useCallback, useRef } from "react";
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
```

- [ ] **Step 3: Commit**

```bash
git add components/hero/scene.tsx components/hero/hero-canvas.tsx
git commit -m "feat: add Scene and HeroCanvas components"
```

---

### Task 7: Hero Section & Page Integration

**Files:**

- Create: `components/hero/hero-section.tsx`
- Modify: `app/(main)/page.tsx`

**Interfaces:**

- Consumes: `<HeroCanvas />`
- Produces: `<HeroSection />` integrated atop `app/(main)/page.tsx`

- [ ] **Step 1: Implement `components/hero/hero-section.tsx`**

Create `components/hero/hero-section.tsx`:

```tsx
"use client";

import dynamic from "next/dynamic";
import { ChevronDown, Radio } from "lucide-react";

// Dynamic import with SSR disabled for WebGL canvas
const HeroCanvas = dynamic(() => import("./hero-canvas").then((mod) => mod.HeroCanvas), {
  ssr: false,
  loading: () => (
    <div className="flex size-full items-center justify-center bg-[#0a0a0a] text-zinc-600 font-mono text-sm">
      [INITIALIZING SYSTEM CORE...]
    </div>
  ),
});

export const HeroSection = () => {
  return (
    <section className="relative flex h-screen w-full flex-col justify-between overflow-hidden bg-[#0a0a0a] select-none">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0 size-full">
        <HeroCanvas />
      </div>

      {/* Floating Minimalist Top Header */}
      <div className="relative z-10 flex w-full items-center justify-between px-8 pt-24 md:px-16 pointer-events-none">
        <div className="flex items-center gap-3">
          <span className="flex size-2 rounded-full bg-amber-500 animate-pulse" />
          <span className="font-mono text-xs tracking-widest text-zinc-400 uppercase">Core Engine // Active</span>
        </div>

        <div className="hidden items-center gap-2 font-mono text-xs text-zinc-500 sm:flex">
          <Radio className="size-3 text-amber-500" />
          <span>Interactive ASCII Dither Field</span>
        </div>
      </div>

      {/* Minimalist Center Title / Tagline */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
        <h1 className="font-mono text-3xl font-bold tracking-tight text-zinc-100 sm:text-5xl md:text-6xl">
          STOUT<span className="text-amber-500">.</span>CORE
        </h1>
        <p className="mt-3 max-w-md font-mono text-xs tracking-wider text-zinc-400 sm:text-sm">
          A kinetic visual experiment combining glTF animation, Bayer matrix dithering, and dynamic phosphor ASCII
          shaders.
        </p>
      </div>

      {/* Floating Bottom Scroll Prompt */}
      <div className="relative z-10 flex w-full flex-col items-center justify-center pb-8 pointer-events-none">
        <div className="flex flex-col items-center gap-1 font-mono text-[10px] tracking-widest text-zinc-400 uppercase">
          <span>Scroll to Explore</span>
          <ChevronDown className="size-4 animate-bounce text-amber-500" />
        </div>
      </div>
    </section>
  );
};
```

- [ ] **Step 2: Update `app/(main)/page.tsx` to include HeroSection**

Edit `app/(main)/page.tsx`:

```tsx
import { Bento } from "@/lib/bento";
import { parseBentoConfig } from "@/lib/bento/types/schema";
import { HeroSection } from "@/core/components/hero/hero-section";

import bentoConfig from "./bento.config.json";

export default async () => {
  const config = parseBentoConfig(bentoConfig);

  return (
    <div className="flex flex-col w-full">
      {/* 3D Hero Section */}
      <HeroSection />

      {/* Bento Grid */}
      <div className="grid grid-cols-[1fr_minmax(auto,1080px)_1fr] py-16">
        <section className="col-start-2">
          <Bento config={config} />
        </section>
      </div>
    </div>
  );
};
```

- [ ] **Step 3: Commit**

```bash
git add components/hero/hero-section.tsx app/(main)/page.tsx
git commit -m "feat: integrate HeroSection into main page"
```

---

### Task 8: Build Verification, Linting, and Testing

**Files:**

- Test all created components and build pipeline

- [ ] **Step 1: Run unit tests**

Run: `npx vitest run`
Expected: All tests pass

- [ ] **Step 2: Run linter and formatting**

Run: `npm run lint && npm run fmt`
Expected: No errors

- [ ] **Step 3: Run production build**

Run: `npx next build`
Expected: Build succeeds with static/prerendered routes

- [ ] **Step 4: Commit any final adjustments**

```bash
git commit -m "chore: verify build and styling standards"
```