import { site } from "@/lib/profile";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: site ? new URL("/sitemap.xml", site).href : undefined,
  };
}
