import * as cheerio from "cheerio";

import { hasValidPrefix } from "@/lib/utils";

export type OpenGraphData = {
  title?: string;
  description?: string;
  icon?: string;
  image?: string;
  url: string;
  siteName?: string;
};

export const fetchOpenGraphData = async (url: string): Promise<OpenGraphData> => {
  if (hasValidPrefix(url, ["localhost"])) return { url };

  try {
    const response = await fetch(url, {
      next: { revalidate: 24 * 60 * 60 },
      headers: {
        "User-Agent": "stout-ni-portfolio-bento/1.0",
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch ${url}: ${response.statusText}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    const getMetaTag = (property: string, nameAttr?: string) =>
      $(`meta[property="${property}"]`).attr("content") ||
      $(`meta[name="${property}"]`).attr("content") ||
      (nameAttr ? $(`meta[name="${nameAttr}"]`).attr("content") : undefined);

    const title = getMetaTag("og:title") || $("title").text();
    const description = getMetaTag("og:description", "description");
    const icon = `https://www.google.com/s2/favicons?domain=${new URL(url).host}&sz=32`;
    const image = getMetaTag("og:image");
    const siteName = getMetaTag("og:site_name");

    return {
      title: title?.trim(),
      description: description?.trim(),
      icon,
      image,
      siteName,
      url,
    };
  } catch (error) {
    console.error(`Error fetching Open Graph data for ${url}:`, error);

    return { url };
  }
};
