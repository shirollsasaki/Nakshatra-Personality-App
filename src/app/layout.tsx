import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#8B5CF6" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0F" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://nakshatra.app"
  ),
  title: {
    default: "Nakshatra - Your Cosmic Personality",
    template: "%s | Nakshatra",
  },
  description:
    "Discover your personality through your birth star. Find your Nakshatra and unlock cosmic insights about yourself.",
  keywords: [
    "nakshatra",
    "astrology",
    "vedic",
    "horoscope",
    "personality",
    "zodiac",
    "birth star",
    "jyotish",
    "indian astrology",
    "rashi",
  ],
  authors: [{ name: "Nakshatra App" }],
  creator: "Nakshatra",
  publisher: "Nakshatra",

  manifest: "/manifest.json",

  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Nakshatra",
  },

  formatDetection: {
    telephone: false,
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://nakshatra.app",
    siteName: "Nakshatra",
    title: "Nakshatra - Your Cosmic Personality",
    description: "Discover your personality through your birth star",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nakshatra - Your Cosmic Personality",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Nakshatra - Your Cosmic Personality",
    description: "Discover your personality through your birth star",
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

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.className} bg-gray-950 text-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
