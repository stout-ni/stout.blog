import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const PROTOCOL_PATTERN = /^[a-z][a-z0-9+.-]*:\/\//i;

const toUrl = (raw: string): URL | null => {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const candidate = trimmed.startsWith("//")
    ? `https:${trimmed}`
    : PROTOCOL_PATTERN.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;

  try {
    return new URL(candidate);
  } catch {
    return null;
  }
};

/**
 * Checks if a URL matches any of the provided host (+ optional path) prefixes.
 * Prevents hostname-prefix spoofing (e.g. `bangumi.tv.evil.com` will NOT match `bangumi.tv`).
 */
export const hasValidPrefix = (url: string, prefixes: readonly string[]): boolean => {
  if (!url || prefixes.length === 0) return false;

  const parsedUrl = toUrl(url);
  if (!parsedUrl) return false;

  const urlHost = parsedUrl.hostname.toLowerCase();
  const urlPath = parsedUrl.pathname;

  return prefixes.some((prefix) => {
    const parsedPrefix = toUrl(prefix);
    if (!parsedPrefix) return false;

    const prefixHost = parsedPrefix.hostname.toLowerCase();
    if (urlHost !== prefixHost) return false;

    const prefixPath = parsedPrefix.pathname;
    if (!prefixPath || prefixPath === "/") return true;

    const normalizedPrefixPath = prefixPath.endsWith("/") ? prefixPath.slice(0, -1) : prefixPath;
    return urlPath === normalizedPrefixPath || urlPath.startsWith(`${normalizedPrefixPath}/`);
  });
};

export const isExternalHref = (href: string): boolean =>
  /^(?:https?:|mailto:|tel:)/i.test(href) || href.startsWith("//");

/**
 * Replaces `{key}` placeholders in a template string with values from `replacements`.
 */
export const t = (text: string, replacements: Record<string, string | number> = {}): string =>
  text.replace(/\{([^{}]+)\}/g, (match, key: string) =>
    Object.hasOwn(replacements, key) ? String(replacements[key]) : match,
  );
