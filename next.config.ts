import type { NextConfig } from "next";

/** `npm run build:pages` makes a plain-file copy for GitHub Pages, served under /JYN. */
const pages = process.env.PAGES === "1";
const base = pages ? "/JYN" : "";

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  env: { NEXT_PUBLIC_BASE_PATH: base },
  // Files ending in .api.ts need a server, so the Pages build leaves them out.
  pageExtensions: pages ? ["tsx", "ts"] : ["tsx", "ts", "api.ts"],
  images: {
    qualities: [75, 88],
    remotePatterns: [{ protocol: "https", hostname: "cdn.shopify.com" }],
    ...(pages && { loader: "custom" as const, loaderFile: "./src/lib/image-loader.ts", deviceSizes: [640, 1080, 1600, 2400], imageSizes: [320] }),
  },
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
  ...(pages ? { output: "export" as const, distDir: ".next-pages", basePath: base, trailingSlash: true } : {
    async headers() {
      return [{
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      }];
    },
  }),
};
export default config;
