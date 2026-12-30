const configuredUrl = process.env.SITE_URL?.trim();

function getSiteUrl(): URL | undefined {
  if (!configuredUrl) {
    return undefined;
  }

  const url = new URL(configuredUrl);

  if (
    url.protocol !== "http:" &&
    url.protocol !== "https:"
  ) {
    throw new Error("SITE_URL must use HTTP or HTTPS.");
  }

  if (
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    url.pathname !== "/"
  ) {
    throw new Error("SITE_URL must be a website origin.");
  }

  return new URL(url.origin);
}

export const siteConfig = {
  name: "Freshmart",

  title: "Freshmart | Fresh Produce Market",

  description:
    "Explore fresh fruits, vegetables and herbs. Shop by kilogram, piece, pack or bunch with flexible quantities and transparent pricing.",

  url: getSiteUrl(),

  locale: "en_US",

  indexable:
    process.env.SITE_INDEXABLE === "true" &&
    getSiteUrl()?.protocol === "https:",
};