const url = new URL(
  process.env.SITE_URL?.trim() || "https://www.indiaevisaguide.com",
);
if (!["https:", "http:"].includes(url.protocol))
  throw new Error("SITE_URL must be HTTP(S).");

// Vercel redirects the apex domain even if an older SITE_URL still names it.
if (url.hostname === "indiaevisaguide.com")
  url.hostname = "www.indiaevisaguide.com";

export const siteOrigin = new URL(url.origin);
