import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Spot the Bot",
  description:
    "Analyze text and explore whether it resembles human-written or AI-generated language.",
  openGraph: {
    title: "Spot the Bot",
    description:
      "Analyze text and explore whether it resembles human-written or AI-generated language.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Spot the Bot",
    description:
      "Analyze text and explore whether it resembles human-written or AI-generated language.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
