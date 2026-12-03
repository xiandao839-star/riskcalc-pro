import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { SITE_CONFIG, buildAlternates } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B0E14",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.enTitle,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.enDescription,
  keywords: [
    "position size calculator",
    "xauusd lot size calculator",
    "crypto futures liquidation calculator",
    "prop firm drawdown calculator",
    "tính lot vàng xauusd",
    "tính giá thanh lý futures",
    "quản lý vốn thi quỹ prop firm",
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  category: "Finance",
  alternates: buildAlternates("home", "en"),
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["vi_VN"],
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.enTitle,
    description: SITE_CONFIG.enDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.enTitle,
    description: SITE_CONFIG.enDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark h-full`}
    >
      <body className="min-h-full bg-[#0B0E14] text-[#F8FAFC] flex flex-col selection:bg-[#10B981]/25 selection:text-[#10B981]">
        {children}
      </body>
    </html>
  );
}
