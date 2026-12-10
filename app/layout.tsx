import type { Metadata } from "next";
import { Syne, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgressHUD } from "@/components/ScrollProgressHUD";
import { SITE_CONFIG } from "@/data/site";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kaivance.studio"),
  title: {
    default: `${SITE_CONFIG.name} — Video Editor & Motion Graphics Artist`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Award-winning cinematic video editor, film editor, and motion graphics artist crafting commercial films, brand stories, and kinetic 2D/3D motion.",
  keywords: [
    "Video Editor",
    "Film Editor",
    "Motion Graphics Artist",
    "After Effects",
    "DaVinci Resolve",
    "Commercial Film Editing",
    "Visual Storyteller",
  ],
  openGraph: {
    title: `${SITE_CONFIG.name} — Crafting Stories Through Motion`,
    description:
      "Cinematic video editing, motion graphics direction, and color grading for global brands, artists, and directors.",
    type: "website",
    images: [
      {
        url: "/images/showreel-poster.jpg",
        width: 1280,
        height: 720,
        alt: `${SITE_CONFIG.name} Showreel`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — Video Editor & Motion Graphics Artist`,
    description:
      "Crafting stories through motion. Explore commercial films, motion identity, and narrative edits.",
    images: ["/images/showreel-poster.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#080808] text-white antialiased selection:bg-[#C6FF00] selection:text-[#080808]">
        <SmoothScrollProvider>
          <CustomCursor />
          <ScrollProgressHUD />
          <Navbar />
          <div className="film-grain pointer-events-none fixed inset-0 z-[1] opacity-40" aria-hidden="true" />
          <div className="relative z-10 flex min-h-screen flex-col">
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
