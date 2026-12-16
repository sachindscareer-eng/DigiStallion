import type { MetadataRoute } from "next";
import { isStaging, site } from "@/content/site";

export const dynamic = "force-static";

// While NEXT_PUBLIC_SITE_ENV is "staging", search engines are asked to stay away.
export default function robots(): MetadataRoute.Robots {
  if (isStaging) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
