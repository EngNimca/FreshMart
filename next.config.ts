import type { NextConfig } from "next";

import { siteConfig } from "./src/lib/site";

const privateRoutes = [
  "/cart",
  "/wishlist",
  "/checkout",
  "/order-confirmation",
];

const nextConfig: NextConfig = {
  poweredByHeader: false,

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },

  async headers() {
    return [
      {
        source: "/:path*",

        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "frame-ancestors 'none'",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },

          ...(!siteConfig.indexable
            ? [
                {
                  key: "X-Robots-Tag",
                  value: "noindex, follow",
                },
              ]
            : []),
        ],
      },

      ...privateRoutes.map((route) => ({
        source: route,

        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, follow",
          },
        ],
      })),
    ];
  },
};

export default nextConfig;