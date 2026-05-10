import { Noto_Sans_JP, Zen_Maru_Gothic } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const noto = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto",
  display: "swap",
});

const zenMaru = Zen_Maru_Gothic({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-zen-maru",
  display: "swap",
});

/** 食材が散らばったようなフラットレイ（背景テクスチャ） */
const BG_INGREDIENTS =
  "https://images.unsplash.com/photo-1542838132-92c53300491e?w=2400&q=80&auto=format&fit=crop";

export const metadata = {
  title: "Mood Kitchen — 気分で決めるレシピ",
  description: "材料・気分でレシピを探し、保存やみんなの投稿（評価・失敗談・写真）を見られるデモサイト",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja" className={`${noto.variable} ${zenMaru.variable}`}>
      <body className={`${noto.className} relative flex min-h-dvh flex-col text-stone-800 antialiased`}>
        <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
          <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-violet-100" />
          <div
            className="absolute inset-0 bg-cover bg-center opacity-[0.2] mix-blend-multiply"
            style={{ backgroundImage: `url('${BG_INGREDIENTS}')` }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgba(255,251,235,0.9),transparent)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-transparent to-orange-50/40" />
        </div>
        <Navbar />
        <main className="relative flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
