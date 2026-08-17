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
