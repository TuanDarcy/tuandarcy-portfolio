import { site } from "@/lib/profile";
export default function sitemap() {
  return site ? ["/", "/more"].map((path) => ({ url: new URL(path, site).href })) : [];
}
