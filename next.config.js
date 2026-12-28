// const WebpackObfuscator = require("webpack-obfuscator");
/** @type {import('next').NextConfig} */
const nextConfig = {
// output: "standalone",
// output: "export",
  // STATIC_EXPORT=true builds a plain static site into out/ (used on Pxxl).
  ...(process.env.STATIC_EXPORT === "true" ? { output: "export", trailingSlash: true } : {}),
  pageExtensions: ["js", "jsx", "mdx", "ts", "tsx"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "raw.githubusercontent.com" },
      { protocol: "https", hostname: "github.com" },
    ],
  },
  // webpack: (config, { dev }) => {
  //   if (!dev) {
  //     config.plugins.push(new WebpackObfuscator({ rotateStringArray: true }));
  //   }
  //   return config;
  // },
  // experimental: {
  //   webpackBuildWorker: true,
  // },
};

//module.exports = nextConfig;
module.exports = nextConfig;
