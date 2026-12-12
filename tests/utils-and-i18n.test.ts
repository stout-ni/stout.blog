import { describe, expect, it } from "vitest";

import { hasLocale, localizeHref } from "@/lib/i18n";
import { hasValidPrefix, isExternalHref, t } from "@/lib/utils";
import en from "@/locales/en.json";
import zh from "@/locales/zh.json";

describe("hasValidPrefix", () => {
  it("should return true when url matches exact hostname or path prefix", () => {
    expect(hasValidPrefix("https://bangumi.tv/user/stout", ["bangumi.tv"])).toBe(true);
    expect(hasValidPrefix("https://www.google.com/maps/place/Kyiv", ["maps.google.com", "www.google.com/maps"])).toBe(
      true,
    );
    expect(hasValidPrefix("//open.spotify.com/track/1234567890abcdef123456", ["open.spotify.com"])).toBe(true);
    expect(hasValidPrefix("http://localhost:3000/test", ["localhost"])).toBe(true);
  });

  it("should return false when url spoofs hostname prefix or does not match path", () => {
    expect(hasValidPrefix("https://bangumi.tv.evil.com/user/stout", ["bangumi.tv"])).toBe(false);
    expect(hasValidPrefix("https://evil.com/bangumi.tv", ["bangumi.tv"])).toBe(false);
    expect(hasValidPrefix("https://www.google.com/search?q=maps", ["www.google.com/maps"])).toBe(false);
    expect(hasValidPrefix("", ["bangumi.tv"])).toBe(false);
  });
});

describe("isExternalHref", () => {
  it("should return true when href uses an external protocol", () => {
    expect(isExternalHref("https://github.com/stout-ni")).toBe(true);
    expect(isExternalHref("mailto:stout.officejob@gmail.com")).toBe(true);
    expect(isExternalHref("//cdn.example.com/file.png")).toBe(true);
  });

  it("should return false when href is an internal route", () => {
    expect(isExternalHref("/en/blog/platform")).toBe(false);
    expect(isExternalHref("/#contact")).toBe(false);
  });
});

describe("t", () => {
  it("should replace placeholders safely when replacements contain repeated or special values", () => {
    expect(t("{x}% of the world explored ({x})", { x: "11.28" })).toBe("11.28% of the world explored (11.28)");
    expect(t("Price: {amount}", { amount: "$&100" })).toBe("Price: $&100");
  });

  it("should not modify placeholder when key is missing from replacements", () => {
    expect(t("Unmatched {unknown} stays intact", { x: 1 })).toBe("Unmatched {unknown} stays intact");
  });
});

describe("i18n helpers and locale dictionaries", () => {
  it("should return true when locale is supported", () => {
    expect(hasLocale("en")).toBe(true);
    expect(hasLocale("zh")).toBe(true);
  });

  it("should return false when locale is unsupported or an Object.prototype key", () => {
    expect(hasLocale("fr")).toBe(false);
    expect(hasLocale("toString")).toBe(false);
    expect(hasLocale("constructor")).toBe(false);
  });

  it("should prefix path with locale when href is a non-localized internal route", () => {
    expect(localizeHref("zh", "/")).toBe("/zh");
    expect(localizeHref("zh", "/blog")).toBe("/zh/blog");
    expect(localizeHref("en", "/#contact")).toBe("/en/#contact");
  });

  it("should not modify href when path is already localized or external", () => {
    expect(localizeHref("en", "/en/blog/hello-world")).toBe("/en/blog/hello-world");
    expect(localizeHref("zh", "https://stout.blog")).toBe("https://stout.blog");
  });

  it("should have matching keys when comparing en.json and zh.json", () => {
    expect(Object.keys(zh).sort()).toEqual(Object.keys(en).sort());
  });
});
