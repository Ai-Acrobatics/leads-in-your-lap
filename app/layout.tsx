import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://leadsinyourlap.com"),
  title: "Leads In Your Lap | Qualified Leads Delivered to Your CRM",
  description:
    "Stop chasing cold leads. Get hyper-targeted leads from people actively searching for your services - delivered straight to your CRM. 30-day money-back guarantee.",
  keywords: [
    "lead generation",
    "qualified leads",
    "B2B leads",
    "local business leads",
    "CRM integration",
    "intent data",
    "lawyer leads",
    "med spa leads",
    "auto dealer leads",
    "real-time leads",
  ],
  authors: [{ name: "Leads In Your Lap" }],
  openGraph: {
    title: "Stop Chasing Cold Leads | Leads In Your Lap",
    description:
      "Get buyers who are already searching for your services - delivered to your CRM daily. 30-day money-back guarantee.",
    url: "https://leadsinyourlap.com",
    siteName: "Leads In Your Lap",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Leads In Your Lap - Qualified Leads Delivered",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qualified Leads Delivered Daily | Leads In Your Lap",
    description:
      "Real-time intent data from people actively searching for your services.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[var(--background)] text-[var(--text-primary)]`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
