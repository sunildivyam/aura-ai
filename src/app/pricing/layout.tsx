import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing Plans",
  description:
    "Explore AURA's illustrative Starter, Growth, and Enterprise pricing concepts and compare features for a connected business intelligence workspace.",
};

export default function PricingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
