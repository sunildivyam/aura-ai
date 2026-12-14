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

export const metadata: Metadata = {
  title: {
    default: "AURA — The Intelligence Layer for Business",
    template: "%s | AURA",
  },
  description:
    "Explore AURA, an AI-powered business intelligence platform concept bringing analytics, AI insights, data sources, and workflow automation into one connected workspace.",
  applicationName: "AURA",
  keywords: [
    "AURA",
    "business intelligence",
    "AI analytics",
    "business analytics",
    "AI-powered insights",
    "workflow automation",
    "data intelligence",
    "SaaS platform",
  ],
  authors: [{ name: "AURA" }],
  creator: "AURA",
  openGraph: {
    type: "website",
    title: "AURA — The Intelligence Layer for Business",
    description:
      "Explore an AI-powered business intelligence platform concept for connected analytics, AI insights, and workflow management.",
    siteName: "AURA",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "AURA — The Intelligence Layer for Business",
    description:
      "Explore an AI-powered business intelligence platform concept for connected analytics, AI insights, and workflow management.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-full flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}
