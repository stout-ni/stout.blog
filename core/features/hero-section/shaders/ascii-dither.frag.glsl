uniform sampler2D tDiffuse;
uniform sampler2D tAscii;
uniform float uCharCount;
uniform vec2 uResolution;
uniform vec2 uCellSize;
uniform vec2 uMouse;
uniform float uHover;
uniform float uHoverRadius;
uniform vec3 uBaseColor;
uniform vec3 uAmberColor;
uniform float uDitherStrength;

varying vec2 vUv;

// 8x8 Bayer ordered dithering matrix normalized to [-0.5, 0.5]
float bayer8x8(vec2 pos) {
  int x = int(mod(pos.x, 8.0));
  int y = int(mod(pos.y, 8.0));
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
  vec2 screenPixel = vUv * uResolution;

  vec2 cellCoord = floor(screenPixel / uCellSize);
  vec2 cellCenterPixel = (cellCoord + 0.5) * uCellSize;
  vec2 cellCenterUv = cellCenterPixel / uResolution;
  vec2 localUv = mod(screenPixel, uCellSize) / uCellSize;

  vec4 sceneColor = texture2D(tDiffuse, cellCenterUv);

  // Discard empty space around the 3D model for background transparency
  if (sceneColor.a < 0.05) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
    return;
  }

  // Rec. 709 perceptual luminance
  float lum = dot(sceneColor.rgb, vec3(0.2126, 0.7152, 0.0722));

  // High-contrast S-curve shaping: deepens shadow crevices and punches specular highlights
  float contrastLum = clamp(smoothstep(0.04, 0.92, lum), 0.0, 0.999);

  // Apply Bayer 8x8 dithering indexed per ASCII cell
  float dither = bayer8x8(cellCoord) * uDitherStrength;
  float ditheredLum = clamp(contrastLum + dither, 0.0, 0.999);

  float charIndex = floor(ditheredLum * uCharCount);

  vec2 asciiUv = vec2(
    (charIndex + localUv.x) / uCharCount,
    localUv.y
  );
  vec4 asciiSample = texture2D(tAscii, asciiUv);
  float charAlpha = asciiSample.r;

  // Aspect-corrected radial distance for circular cursor hover spotlight
  vec2 aspectCorrect = vec2(uResolution.x / uResolution.y, 1.0);
  float mouseDist = distance(cellCenterUv * aspectCorrect, uMouse * aspectCorrect);
  float hoverInfluence = smoothstep(uHoverRadius, 0.0, mouseDist) * uHover;

  // Modulate character brightness with local luminance for depth
  vec3 shadedBase = mix(uBaseColor * 0.45, uBaseColor * 1.25, ditheredLum);
  vec3 charColor = mix(shadedBase, uAmberColor, hoverInfluence);
  charColor += uAmberColor * (hoverInfluence * 0.5);

  gl_FragColor = vec4(charColor, charAlpha);
}
