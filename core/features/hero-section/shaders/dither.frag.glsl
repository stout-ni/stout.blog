uniform sampler2D tDiffuse;
uniform vec2 uResolution;
uniform float uGridSize;
uniform float uPixelSizeRatio;
uniform float uInvertColor;
uniform float uDispersion;
uniform vec3 uPalette[5];

varying vec2 vUv;

/**
 * Deterministic 2D -> 1D hash in [0, 1) for per-pixel vertical scatter & dissolve.
 */
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

/**
 * 4x4 Bayer ordered dithering threshold in (0, 1).
 * Adapted from https://github.com/niccolofanton/dithering-shader
 */
float bayer4x4Threshold(vec2 pos) {
  vec2 pixel = floor(mod(pos.xy / uGridSize, 4.0));
  int x = int(pixel.x);
  int y = int(pixel.y);

  if (x == 0) {
    if (y == 0) return 16.0 / 17.0;
    if (y == 1) return 5.0 / 17.0;
    if (y == 2) return 13.0 / 17.0;
    return 1.0 / 17.0;
  } else if (x == 1) {
    if (y == 0) return 8.0 / 17.0;
    if (y == 1) return 12.0 / 17.0;
    if (y == 2) return 4.0 / 17.0;
    return 9.0 / 17.0;
  } else if (x == 2) {
    if (y == 0) return 14.0 / 17.0;
    if (y == 1) return 2.0 / 17.0;
    if (y == 2) return 15.0 / 17.0;
    return 3.0 / 17.0;
  } else {
    if (y == 0) return 6.0 / 17.0;
    if (y == 1) return 10.0 / 17.0;
    if (y == 2) return 7.0 / 17.0;
    return 11.0 / 17.0;
  }
}

vec3 getPaletteColor(int index) {
  if (index <= 0) return uPalette[0];
  if (index == 1) return uPalette[1];
  if (index == 2) return uPalette[2];
  if (index == 3) return uPalette[3];
  return uPalette[4];
}

void main() {
  if (uDispersion >= 0.999) {
    gl_FragColor = vec4(0.0);
    return;
  }

  vec2 fragCoord = vUv * uResolution;

  // Apply pixelation based on grid size and pixel-size ratio
  float pixelSize = max(1.0, uGridSize * uPixelSizeRatio);
  vec2 cellCoord = floor(fragCoord / pixelSize);
  vec2 sourceCell = cellCoord;

  // Scatter pixels vertically (both upward and downward) as uDispersion progresses
  if (uDispersion > 0.001) {
    float randDir = hash12(cellCoord);
    float randSpeed = 0.4 + hash12(cellCoord + vec2(37.2, 17.9)) * 1.4;
    float randDissolve = hash12(cellCoord + vec2(91.7, 53.1));

    // Progressive pixel drop-out until every pixel completely disappears
    float dissolveRate = smoothstep(0.08, 0.98, uDispersion);
    float survival = mix(bayer4x4Threshold(fragCoord), randDissolve, 0.72);
    if (survival < dissolveRate) {
      gl_FragColor = vec4(0.0);
      return;
    }

    // Split pixels both upward (+1) and downward (-1) with organic interleaving
    float verticalBias = (vUv.y - 0.5) * 0.75 + (randDir - 0.5);
    float dir = verticalBias >= 0.0 ? 1.0 : -1.0;

    float easeDisp = uDispersion * uDispersion;
    float scatterUv = easeDisp * 0.58 * randSpeed;
    float scatterCells = floor((scatterUv * uResolution.y) / pixelSize);
    sourceCell = cellCoord - vec2(0.0, dir * scatterCells);
  }

  vec2 pixelatedUV = (sourceCell + 0.5) * pixelSize / uResolution;
  if (pixelatedUV.y < 0.0 || pixelatedUV.y > 1.0) {
    gl_FragColor = vec4(0.0);
    return;
  }

  vec4 sceneSample = texture2D(tDiffuse, pixelatedUV);

  // Preserve transparent background around the 3D model
  if (sceneSample.a < 0.05) {
    gl_FragColor = vec4(0.0);
    return;
  }

  // Rec. 709 perceptual luminance shaped across the full 5-stop tonal range
  float luminance = dot(sceneSample.rgb, vec3(0.2126, 0.7152, 0.0722));
  float tone = clamp(smoothstep(0.04, 0.94, luminance), 0.0, 1.0);

  // Map luminance onto the 4 intervals between the 5 ordered theme palette stops
  float scaled = tone * 4.0;
  int lowerIdx = int(floor(scaled));
  int upperIdx = min(lowerIdx + 1, 4);
  float frac = fract(scaled);

  // Dither between adjacent stops using the 4x4 Bayer threshold
  float threshold = bayer4x4Threshold(sourceCell * pixelSize);
  vec3 finalColor = frac < threshold ? getPaletteColor(lowerIdx) : getPaletteColor(upperIdx);

  // Invert color if requested
  if (uInvertColor > 0.5) {
    finalColor = 1.0 - finalColor;
  }

  gl_FragColor = vec4(finalColor, 1.0);
  #include <colorspace_fragment>
}
