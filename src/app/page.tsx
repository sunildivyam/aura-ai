import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CTASection } from "@/components/marketing/cta-section";
import { FeaturesSection } from "@/components/marketing/features-section";
import { HeroSection } from "@/components/marketing/hero-section";
import { TrustedSection } from "@/components/marketing/trusted-section";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Business Intelligence Platform",
  description:
    "Discover AURA, an AI-powered business intelligence platform concept connecting analytics, intelligent workflows, and business insights in one workspace.",
  openGraph: {
    title: "AURA — The Intelligence Layer for Business",
    description:
      "One connected workspace for business intelligence, AI insights, analytics, and workflow automation.",
  },
};

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="main-content">
        <HeroSection />
        <TrustedSection />
        <FeaturesSection />
        <CTASection />
      </main>

      <SiteFooter />
    </>
  );
}
