import { site } from "@/lib/profile";
import Link from "next/link";
import { PortfolioTabs } from "@/components/sections/PortfolioTabs";
import { FloatingMusicPlayer } from "@/components/sections/FloatingMusicPlayer";
export const metadata = {
  title: "Góc cá nhân | Tuấn Darcy",
  description: "Ảnh, nhạc, sách và sở thích của Tuấn Darcy.",
  alternates: site ? { canonical: "/more" } : undefined,
  openGraph: null,
  twitter: null,
};
export default function More() {
  return (
    <main
      style={{ fontFamily: "Manrope Variable, sans-serif" }}
      className="min-h-screen bg-neutral-950 text-white"
    >
      <Link className="inline-block p-6" href="/">
        ← Tuấn Darcy
      </Link>
      <PortfolioTabs />
      <FloatingMusicPlayer />
    </main>
  );
}
