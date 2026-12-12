import "server-only";
import * as cheerio from "cheerio";
import { cacheLife, cacheTag } from "next/cache";

import { hasValidPrefix } from "@/lib/utils";

const REQUEST_TIMEOUT_MS = 5_000;

export interface OpenGraphData {
  title?: string;
  description?: string;
  icon?: string;
  image?: string;
  url: string;
  siteName?: string;
}

export const fetchOpenGraphData = async (url: string): Promise<OpenGraphData> => {
  "use cache";

  cacheLife("days");
  cacheTag("open-graph", `open-graph-${url}`);

  if (hasValidPrefix(url, ["localhost", "127.0.0.1"])) return { url };

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "stout-ni-portfolio-bento/1.0",
        Accept: "text/html,application/xhtml+xml",
      },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`);
    }

    const contentType = response.headers.get("content-type") ?? "";
    if (contentType && !contentType.includes("text/html") && !contentType.includes("application/xhtml+xml"))
      return { url };

    const html = await response.text();
    const $ = cheerio.load(html);

    const getMetaTag = (property: string, fallbackName?: string) =>
      $(`meta[property="${property}"]`).attr("content") ||
      $(`meta[name="${property}"]`).attr("content") ||
      (fallbackName ? $(`meta[name="${fallbackName}"]`).attr("content") : undefined);

    const title = getMetaTag("og:title") || $("title").first().text();
    const description = getMetaTag("og:description", "description");
    const icon = `https://www.google.com/s2/favicons?domain=${new URL(url).host}&sz=32`;
    const image = getMetaTag("og:image");
    const siteName = getMetaTag("og:site_name");

    return {
      title: title?.trim() || undefined,
      description: description?.trim() || undefined,
      icon,
      image,
      siteName: siteName?.trim() || undefined,
      url,
    };
  } catch (error) {
    console.error(`Error fetching Open Graph data for ${url}:`, error);
    return { url };
  }
};
