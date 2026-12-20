import type { Metadata, Viewport } from "next";
import {
  Manrope,
  DM_Sans,
  Cormorant_Garamond,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://audiosphere.in"),
  title: {
    default:
      "AudioSphere — Home Audio, Home Theatre & Acoustic Installation in Tirupur & Coimbatore",
    template: "%s | AudioSphere",
  },
  description:
    "Discover premium home audio systems, immersive home cinema, and professional audio installation services in Tirupur and Coimbatore with AudioSphere.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "AudioSphere",
    title: "AudioSphere — Bright Luxury Home Audio & Home Theatre Showroom",
    description:
      "Explore interactive 3D rooms, speakers, and architectural audio installation across Tirupur and Coimbatore.",
    images: [
      {
        url: "/images/rooms/living-room.jpg",
        width: 1408,
        height: 768,
        alt: "AudioSphere sunlit luxury living room audio showroom",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F7F5F0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${dmSans.variable} ${cormorant.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#F7F5F0] text-[#242424] antialiased selection:bg-[#C69B50]/25 selection:text-[#242424] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
