import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { site, title, description } from "@/lib/profile";
import "@fontsource-variable/manrope";
import "./globals.css";
import "./portfolio.css";

export const metadata: Metadata = {
  metadataBase: site ? new URL(site) : undefined,
  title,
  description,
  authors: [{ name: "Tuấn Darcy", url: site }],
  openGraph: {
    type: "profile",
    locale: "vi_VN",
    title,
    description,
    siteName: "Tuấn Darcy",
    ...(site ? { url: site, images: ["/darcy.png"] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    ...(site ? { images: ["/darcy.png"] } : {}),
  },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
