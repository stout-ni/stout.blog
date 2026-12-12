import createMDX from "@next/mdx";

const withMDX = createMDX({
  extension: /.mdx?$/,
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
      "*.glsl": {
        loaders: ["raw-loader"],
        as: "*.js",
      },
      "*.vert": {
        loaders: ["raw-loader"],
        as: "*.js",
      },
      "*.frag": {
        loaders: ["raw-loader"],
        as: "*.js",
      },
    },
  },
  webpack: (config) => {
    config.module.rules.push(
      {
        test: /\.svg$/i,
        issuer: /\.[jt]sx?$/,
        use: ["@svgr/webpack"],
      },
      {
        test: /\.(glsl|vs|fs|vert|frag)$/,
        exclude: /node_modules/,
        use: ["raw-loader"],
      },
    );
    return config;
  },
  images: {
    remotePatterns: [new URL("https://i.scdn.co/image/**")],
  },
});
