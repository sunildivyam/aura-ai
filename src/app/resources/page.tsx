import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Lightbulb,
  Sparkles,
} from "lucide-react";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ResourceCatalog } from "@/components/marketing/resources/resource-catalog";
import { resources } from "@/lib/resources";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resources & Insights",
  description:
    "Explore practical guides and illustrative insights covering business intelligence, AI, analytics, automation, and business strategy.",
};

export default function ResourcesPage() {
  const featured = resources.find((resource) => resource.featured);

  return (
    <>
      <SiteHeader />

      <main className="overflow-hidden">
        {/* Hero */}
        <section className="relative border-b border-border/60">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.13),transparent_60%)]" />

          <div className="mx-auto max-w-7xl px-6 py-24 text-center sm:py-32">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/5 px-4 py-2 text-sm text-indigo-500">
              <BookOpen className="h-4 w-4" />
              The AURA resource library
            </div>

            <h1 className="mx-auto mt-8 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Ideas that make
              <span className="block bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent pb-2">
                better business possible.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              Explore practical guides, insights, and ideas on business
              intelligence, AI, analytics, and operational excellence.
            </p>

            <Link
              href="#resource-library"
              className="mt-9 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Explore resources
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Featured resource */}
        {featured && (
          <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
            <div className="grid overflow-hidden rounded-3xl border border-border/70 bg-card lg:grid-cols-2">
              <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-500/20 via-violet-500/10 to-transparent p-10">
                <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(var(--color-muted-foreground)_0.7px,transparent_0.7px)] [background-size:18px_18px]" />

                <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-indigo-500/20 bg-background/80 text-indigo-500 shadow-2xl">
                  <Lightbulb className="h-12 w-12" />
                </div>

                <span className="absolute left-6 top-6 rounded-full bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white">
                  Featured guide
                </span>
              </div>

              <div className="flex flex-col justify-center p-8 sm:p-12">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="rounded-full bg-indigo-500/10 px-3 py-1 font-medium text-indigo-500">
                    {featured.category}
                  </span>
                  <span>{featured.readTime}</span>
                </div>

                <h2 className="mt-6 text-3xl font-semibold tracking-tight">
                  {featured.title}
                </h2>

                <p className="mt-5 leading-7 text-muted-foreground">
                  {featured.description}
                </p>

                <Link
                  href={`/resources/${featured.slug}`}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-indigo-500 hover:text-indigo-400"
                >
                  Read the guide
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Resource catalogue */}
        <section
          id="resource-library"
          className="border-y border-border/60 bg-muted/20"
        >
          <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
            <div className="mb-10 max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-indigo-500">
                Explore the library
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Knowledge for every business challenge.
              </h2>
              <p className="mt-5 leading-7 text-muted-foreground">
                Browse practical ideas and educational resources, organized
                around the topics that matter to modern businesses.
              </p>
            </div>

            <ResourceCatalog />

            <p className="mt-10 text-center text-xs text-muted-foreground">
              Independent product concept. Resource content is illustrative
              educational material.
            </p>
          </div>
        </section>

        {/* FAQ CTA */}
        <section className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
          <div className="rounded-3xl border border-border/70 bg-card p-8 text-center sm:p-12">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500">
              <Sparkles className="h-6 w-6" />
            </div>

            <h2 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">
              Have questions about AURA?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
              Visit our FAQ to explore answers about the platform, its
              capabilities, and the proposed pricing plans.
            </p>

            <Link
              href="/faq"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Visit FAQs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
