import type { MetadataRoute } from "next";

import { products } from "@/data/products";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  if (!baseUrl) {
    return [];
  }

  const publicPages = [
    "/",
    "/shop",
    "/about",
    "/faq",
    "/contact",
    "/terms-and-conditions",
    "/privacy-policy",
  ];

  const staticPages: MetadataRoute.Sitemap =
    publicPages.map((path) => ({
      url: new URL(path, baseUrl).toString(),
    }));

  const productPages: MetadataRoute.Sitemap =
    products.map((product) => ({
      url: new URL(
        `/shop/${product.slug}`,
        baseUrl
      ).toString(),
    }));

  return [
    ...staticPages,
    ...productPages,
  ];
}