import createMDX from "@next/mdx";

const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-directive", "remark-directive-rehype"],
    rehypePlugins: ["rehype-slug"],
  },
});

export default withMDX({
  cacheComponents: true,
  turbopack: {
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
    },
  },
  images: {
    remotePatterns: [new URL("https://i.scdn.co/image/**")],
  },
});
