import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://slkaze.gg"),
  title: {
    default: "SL KAZE GAMING HUB — Sri Lanka's Premium Gaming Platform",
    template: "%s · SL KAZE GAMING HUB",
  },
  description:
    "Discover, download and play the best PC, mobile, browser, 3D and 2D games. Curated by SL KAZE Gaming Hub, proudly made for Sri Lankan gamers.",
  keywords: [
    "SL KAZE",
    "Sri Lanka gaming",
    "PC games Sri Lanka",
    "mobile games",
    "browser games",
    "gaming hub",
  ],
  authors: [{ name: "SL KAZE Gaming Hub" }],
  creator: "SL KAZE Gaming Hub",
  openGraph: {
    title: "SL KAZE GAMING HUB",
    description: "Sri Lanka's premium gaming hub — discover, download and play.",
    images: [{ url: "/hero-bg.jpg", width: 1280, height: 720, alt: "SL KAZE Gaming Hub" }],
    type: "website",
    siteName: "SL KAZE Gaming Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "SL KAZE GAMING HUB",
    description: "Sri Lanka's premium gaming hub — discover, download and play.",
    images: ["/hero-bg.jpg"],
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#04060e",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Audiowide&family=Inter:wght@400;500;600;700&family=Orbitron:wght@700;800;900&family=Oxanium:wght@700;800&family=Rajdhani:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
