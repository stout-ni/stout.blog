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
