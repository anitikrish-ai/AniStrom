import type { Metadata, Viewport } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileNav } from "@/components/layout/MobileNav";
import { Toaster } from "sonner";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AniStorm — Premium Anime Streaming",
    template: "%s | AniStorm",
  },
  description:
    "Watch your favorite anime in HD with Sub and Dub on AniStorm. Discover trending, popular, and seasonal anime with a beautiful streaming experience.",
  keywords: [
    "anime",
    "streaming",
    "watch anime",
    "anime online",
    "sub",
    "dub",
    "anistorm",
    "free anime",
    "HD anime",
  ],
  authors: [{ name: "AniStorm" }],
  creator: "AniStorm",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: "AniStorm",
    title: "AniStorm — Premium Anime Streaming",
    description:
      "Watch your favorite anime in HD with Sub and Dub on AniStorm.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AniStorm — Premium Anime Streaming",
    description:
      "Watch your favorite anime in HD with Sub and Dub on AniStorm.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#0B0F19",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${outfit.variable} ${jetbrains.variable} dark`}>
      <body className="bg-storm-bg text-storm-text font-sans antialiased">
        <div className="particles-bg" />
        <Navbar />
        <main className="min-h-screen pt-16 pb-20 md:pb-0">{children}</main>
        <Footer />
        <MobileNav />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "rgba(26, 31, 46, 0.95)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              color: "#F8FAFC",
              borderRadius: "16px",
              backdropFilter: "blur(20px)",
            },
          }}
        />
      </body>
    </html>
  );
}
