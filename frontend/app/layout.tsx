import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Skilconomy — Digital Business Platform",
    template: "%s | Skilconomy",
  },
  description:
    "Official Skilconomy Digital Platform for services delivery, client portal, industry-standard tech training, and innovation labs.",
  keywords: [
    "Skilconomy",
    "Digital Platform",
    "Software Engineering Services",
    "Cloud Infrastructure",
    "Tech Training Programmes",
    "Talent Acceleration",
    "Skilconomy Labs",
  ],
  authors: [{ name: "Skilconomy Ltd" }],
  creator: "Skilconomy Ltd",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://skilconomy.com"
  ),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://skilconomy.com",
    siteName: "Skilconomy",
    title: "Skilconomy — Digital Business Platform",
    description:
      "Enterprise digital services, client portal, tech training academy, and innovation labs.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1A237E",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full ${plusJakartaSans.variable}`}>
      <body className="flex min-h-full flex-col antialiased bg-white text-[var(--color-text-primary)]">
        <Suspense fallback={<div className="h-20 w-full border-b border-slate-100 bg-white" />}>
          <Navbar />
        </Suspense>
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
