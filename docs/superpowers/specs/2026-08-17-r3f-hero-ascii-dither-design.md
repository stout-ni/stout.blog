# R3F Hero Section with ASCII & Dithering Effects — Design Spec

## Overview

An interactive 3D Hero section built with React Three Fiber (R3F) for the homepage (`app/(main)/page.tsx`). It loads an animated 3D core model (`/public/core.glb`), renders with a custom GPU Bayer-matrix dithered ASCII post-processing shader, shifts perspective based on scroll position, and illuminates ASCII characters in warm amber phosphor glow under the user's cursor.

## Requirements & Scope

1. **ASCII & Dithering Post-Processing Effect:**
   - Monospace font character texture atlas containing the specified character set ordered by ascending visual density: `" "`, `_`, `.`, `,`, `<`, `/`, `>`, `0`.
   - 8x8 Bayer matrix ordered dithering in GLSL shader pass to create retro terminal texture before ASCII character quantization.
   - Screen-space rendering via an offscreen WebGLRenderTarget (FBO) and full-screen quad.

2. **3D Model & Animation:**
   - Model source: `/public/core.glb`.
   - Automatically loops the built-in `'CINEMA_4D_Main'` animation clip upon mount with smooth fade-in.
   - Soft ambient and directional scene lighting to give depth and highlight model curvature.

3. **Scroll-Driven Camera & Perspective Shift:**
   - Camera smoothly transitions perspective, orbital position (from `[0, 0, 5]` to high-angle `[1.5, 3.0, 4.0]`), target, and tilt in response to page scroll progress.
   - Uses `useFrame` with exponential lerping for buttery 60+ FPS motion.

4. **Cursor-Reactive Hover Illumination:**
   - Base appearance: Dark monochrome phosphor palette (`#0d0d0d` background, `#a3a3a3` ASCII glyphs).
   - When hovering over the model, the screen-space cursor coordinates (`uMouse`) and hover intensity (`uHover`) are passed to the shader.
   - Characters within a radial spotlight around the cursor smoothly shift to warm amber phosphor glow (`#ffb000` / `#f59e0b`).

5. **Page Layout & Minimalist UI Overlay:**
   - Full viewport (`min-h-screen`) Hero section atop `app/(main)/page.tsx`, transitioning seamlessly into the existing Bento grid.
   - Minimalist typography overlay with title, status indicator, and animated scroll-down prompt.
   - Client-side dynamic import (`ssr: false`) with Suspense skeleton to avoid hydration mismatches.

---

## Component Architecture

```
components/hero/
├── hero-section.tsx         # Client container with minimalist UI overlay & dynamic 3D canvas loader
├── hero-canvas.tsx          # R3F Canvas wrapper with camera defaults and WebGL fallback
├── scene.tsx                # R3F Scene with lighting, model, scroll controller, and post-processing pass
├── model.tsx                # GLTF loader, animation playback ('CINEMA_4D_Main'), pointer event emitter
├── ascii-dither-pass.tsx    # FBO post-processing pass, Bayer matrix dithering, ASCII shader
├── ascii-atlas.ts           # Helper to generate HTML Canvas monospace character texture atlas
└── scroll-controller.tsx    # Scroll listener & camera lerp coordinator
```

---

## Data Flow & Shader Pipeline

1. **Rendering Pass 1 (Scene -> FBO):**
   - Three.js WebGLRenderer renders the 3D model and lights into a `THREE.WebGLRenderTarget`.
2. **Post-Processing Pass 2 (FBO -> Screen Quad):**
   - **Uniforms:**
     - `tDiffuse`: Scene color texture from FBO.
     - `tAscii`: Monospace character texture atlas containing glyphs `[' ', '_', '.', ',', '<', '/', '>', '0']`.
     - `uCharCount`: Number of characters in the ramp (8).
     - `uResolution`: Viewport resolution `vec2(width, height)`.
     - `uCharSize`: Pixel size of each ASCII cell (e.g., `vec2(8.0, 16.0)` or dynamic scale).
     - `uMouse`: Normalized screen-space cursor coordinates `vec2(x, y)`.
     - `uHover`: Float `0.0` to `1.0` lerped hover intensity.
     - `uHoverRadius`: Screen-space radial radius (e.g. `0.2`).
     - `uBaseColor`: `vec3` monochrome character color (`#a3a3a3`).
     - `uBgColor`: `vec3` dark background color (`#0a0a0a`).
     - `uAmberColor`: `vec3` warm amber highlight (`#ffb000`).
   - **Fragment Logic:**
     - Calculate cell index and cell-local UV coordinates.
     - Sample scene texture at center of cell to determine cell luminance.
     - Fetch 8x8 Bayer matrix dither value: `dither = bayer8x8(pixelCoord % 8) / 64.0 - 0.5`.
     - Quantize dithered luminance `clamp(luminance + dither * 0.25, 0.0, 1.0)` into ASCII char index `[0..7]`.
     - Sample character glyph alpha from `tAscii`.
     - Compute distance from cell center to `uMouse`.
     - Interpolate color between `uBaseColor` and `uAmberColor` based on distance falloff and `uHover`.
     - Final color = `mix(uBgColor, charColor, charAlpha)`.

---

## Error Handling & Edge Cases

- **WebGL Disabled / Unsupported:** Component catches WebGL initialization errors and displays a stylized CSS fallback container.
- **Model Load Delay:** Suspense shows an ambient pulsating terminal wireframe / loader until GLTF textures and buffers finish downloading.
- **Window Resize:** FBO render target and shader resolution uniforms update automatically on viewport resize.
- **Device Pixel Ratio (DPR):** Clamped between `1.0` and `2.0` to ensure smooth frame rate on high-density Retina screens.

---

## Verification & Testing Plan

1. **Visual & Rendering Verification:**
   - Confirm `/public/core.glb` loads and plays `'CINEMA_4D_Main'` animation seamlessly.
   - Verify ASCII characters from `_.,</>0` render sharply with 8x8 Bayer dithering.
   - Test cursor hovering over 3D model: ASCII characters within radial cursor area turn amber.
   - Test page scrolling: Camera smoothly shifts perspective as user scrolls down toward Bento grid.
2. **Build & Quality Verification:**
   - Execute Next.js build: `npx next build` to ensure zero compilation or TypeScript errors.
   - Lint check: `npm run lint` / `npm run fmt` to ensure clean code style.