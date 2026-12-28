const url = new URL(
  process.env.SITE_URL?.trim() || "https://indiaevisaguide.com",
);
if (!["https:", "http:"].includes(url.protocol))
  throw new Error("SITE_URL must be HTTP(S).");

export const siteOrigin = new URL(url.origin);
