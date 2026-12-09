import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

/**
 * Checks if a URL starts with any of the provided prefixes.
 *
 * @param url - The URL to validate.
 * @param prefixes - An array of valid prefix strings.
 * @returns True if the URL starts with at least one prefix, otherwise false.
 */
export const hasValidPrefix = (url: string, prefixes: string[]) => {
  if (!url || !prefixes || prefixes.length === 0) {
    return false;
  }

  // Removes protocol-relative from the start
  const stripProtocol = (str: string) => str.replace(/^(?:https?:)?\/\//i, "");

  const normalizedUrl = stripProtocol(url);

  return prefixes.some((prefix) => {
    const normalizedPrefix = stripProtocol(prefix);
    return normalizedUrl.startsWith(normalizedPrefix);
  });
};

/**
 * Replaces placeholders in a string with corresponding values from a replacements object.
 *
 * @param text - The string containing placeholders to be replaced.
 * @param replacements - An object where keys are placeholder names and values are the strings to replace them with.
 * @returns The string with placeholders replaced by their corresponding values.
 */
export const t = (text: string, replacements: Record<string, string | number> = {}) => {
  let translatedText = text;

  for (const [key, value] of Object.entries(replacements)) {
    const placeholder = `{${key}}`;
    translatedText = translatedText.replace(new RegExp(placeholder, "g"), String(value));
  }

  return translatedText;
};
