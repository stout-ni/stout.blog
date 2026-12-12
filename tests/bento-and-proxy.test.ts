import { describe, expect, it, vi } from "vitest";

import careerBentoConfig from "@/core/features/career-section/bento.config.json";
import contactBentoConfig from "@/core/features/contact-section/bento.config.json";
import hobbyBentoConfig from "@/core/features/hobby-section/bento.config.json";
import { extractGoogleMapsCoordinates } from "@/lib/bento/helpers/map";
import { extractTrackId } from "@/lib/bento/helpers/spotify";
import { getSteamProfileUrl } from "@/lib/bento/helpers/steam";
import { parseBentoConfig } from "@/lib/bento/types/schema";
import { negotiateLocale } from "@/proxy";

vi.mock("server-only", () => ({}));

describe("parseBentoConfig", () => {
  it("should not throw when parsing production bento config files", () => {
    expect(() => parseBentoConfig(careerBentoConfig)).not.toThrow();
    expect(() => parseBentoConfig(contactBentoConfig)).not.toThrow();
    expect(() => parseBentoConfig(hobbyBentoConfig)).not.toThrow();
  });

  it("should apply default spans and accept relative url when parsing a blog item", () => {
    const parsed = parseBentoConfig([
      {
        type: "blog",
        title: "Hello, World!",
        url: "/en/blog/hello-world",
      },
    ]);

    expect(parsed[0]).toMatchObject({
      type: "blog",
      colSpan: 1,
      rowSpan: 1,
      url: "/en/blog/hello-world",
    });
  });

  it("should throw when custom component or icon name is unregistered", () => {
    expect(() =>
      parseBentoConfig([
        {
          type: "custom",
          component: "non-existent-component",
        },
      ]),
    ).toThrow();

    expect(() =>
      parseBentoConfig([
        {
          type: "text",
          icon: "non-existent-icon",
          content: "test",
        },
      ]),
    ).toThrow();
  });
});

describe("extractGoogleMapsCoordinates", () => {
  it("should return coordinates and zoom when url uses standard @lat,lng,zoom format", () => {
    expect(
      extractGoogleMapsCoordinates("https://www.google.com/maps/place/Kyiv,+02000/@50.446336,30.5168384,12z/data=!4m6"),
    ).toEqual({
      latitude: 50.446336,
      longitude: 30.5168384,
      zoom: 12,
    });
  });

  it("should return coordinates and zoom when url uses legacy ll and z query parameters", () => {
    expect(extractGoogleMapsCoordinates("https://maps.google.com/?ll=35.6762,139.6503&z=14")).toEqual({
      latitude: 35.6762,
      longitude: 139.6503,
      zoom: 14,
    });
  });

  it("should return null when url contains no coordinates", () => {
    expect(extractGoogleMapsCoordinates("https://www.google.com/maps")).toBeNull();
  });
});

describe("Spotify and Steam URL helpers", () => {
  it("should return track id when given a valid Spotify track url", () => {
    expect(extractTrackId("https://open.spotify.com/track/1234567890abcdef123456?si=abc")).toBe(
      "1234567890abcdef123456",
    );
  });

  it("should return vanity or profile url when given a Steam vanity name or 64-bit id", () => {
    expect(getSteamProfileUrl("stout_ni")).toBe("https://steamcommunity.com/id/stout_ni");
    expect(getSteamProfileUrl("76561198000000000")).toBe("https://steamcommunity.com/profiles/76561198000000000");
  });
});

describe("negotiateLocale", () => {
  it("should return matched locale when Accept-Language header specifies a supported language", () => {
    expect(negotiateLocale("zh-CN,zh;q=0.9,en;q=0.8")).toBe("zh");
    expect(negotiateLocale("en-US,en;q=0.9")).toBe("en");
  });

  it("should return default locale when Accept-Language header is missing, wildcard, or malformed", () => {
    expect(negotiateLocale("*")).toBe("en");
    expect(negotiateLocale(null)).toBe("en");
    expect(negotiateLocale(";;invalid-header;;")).toBe("en");
  });
});
