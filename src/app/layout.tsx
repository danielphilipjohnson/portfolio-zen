import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ZenNavbar from "@/components/layouts/Navbar";
import ZenFooter from "@/components/layouts/Footer";
import ScrollToTop from "@/components/ScrollToTop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://danielphilipjohnson.com"),
  title: {
    default: "Daniel Philip Johnson | Senior Frontend Engineer & Frontend Architect",
    template: "%s | Daniel Philip Johnson",
  },
  description: "Senior Frontend Engineer & Frontend Architect specialising in frontend architecture, performance, and high-trust fintech products. Currently at Loan.co.uk. React, Next.js, TypeScript.",
  keywords: ["senior frontend engineer", "frontend architecture", "React", "Next.js", "TypeScript", "fintech", "web performance", "design systems"],
  authors: [{ name: "Daniel Philip Johnson", url: "https://danielphilipjohnson.com" }],
  creator: "Daniel Philip Johnson",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://danielphilipjohnson.com",
    siteName: "Daniel Philip Johnson",
    title: "Daniel Philip Johnson | Senior Frontend Engineer & Frontend Architect",
    description: "Senior Frontend Engineer & Frontend Architect specialising in frontend architecture, performance, and high-trust fintech products. Currently at Loan.co.uk.",
    images: [{
      url: "/images/og/home-og.jpg",
      width: 1200,
      height: 630,
      alt: "Daniel Philip Johnson — Senior Frontend Engineer & Frontend Architect",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Daniel Philip Johnson | Senior Frontend Engineer & Frontend Architect",
    description: "Senior Frontend Engineer & Frontend Architect specialising in frontend architecture, performance, and high-trust fintech products. Currently at Loan.co.uk.",
    images: ["/images/og/home-og.jpg"],
    creator: "@danielp_johnson",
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
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#1c1917" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>

      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ZenNavbar />
        <ScrollToTop />
        {children}
        <ZenFooter />
      </body>
    </html>
  );
}
