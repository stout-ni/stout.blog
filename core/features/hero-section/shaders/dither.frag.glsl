uniform sampler2D tDiffuse;
uniform vec2 uResolution;
uniform float uGridSize;
uniform float uPixelSizeRatio;
uniform float uInvertColor;
uniform vec3 uPalette[5];

varying vec2 vUv;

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
  vec2 fragCoord = vUv * uResolution;

  // Apply pixelation based on grid size and pixel-size ratio
  float pixelSize = max(1.0, uGridSize * uPixelSizeRatio);
  vec2 pixelatedUV = (floor(fragCoord / pixelSize) + 0.5) * pixelSize / uResolution;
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
  float threshold = bayer4x4Threshold(fragCoord);
  vec3 finalColor = frac < threshold ? getPaletteColor(lowerIdx) : getPaletteColor(upperIdx);

  // Invert color if requested
  if (uInvertColor > 0.5) {
    finalColor = 1.0 - finalColor;
  }

  gl_FragColor = vec4(finalColor, 1.0);
  #include <colorspace_fragment>
}
