import type { MetadataRoute } from "next";
import {
  HAS_CONFIRMED_PRODUCTION_URL,
  IS_PREVIEW_DEPLOYMENT,
  SITE_URL,
} from "@/data/portfolio";

export default function robots(): MetadataRoute.Robots {
  if (IS_PREVIEW_DEPLOYMENT) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  return {
    rules: [{ userAgent: "*", allow: "/" }],
    ...(HAS_CONFIRMED_PRODUCTION_URL
      ? { sitemap: `${SITE_URL}/sitemap.xml` }
      : {}),
  };
}
