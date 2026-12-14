import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Building2,
  Clock3,
  Workflow,
} from "lucide-react";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { resources } from "@/lib/resources";
import { Metadata } from "next";

const icons = {
  analytics: BarChart3,
  ai: BrainCircuit,
  operations: Workflow,
  business: Building2,
};

export function generateStaticParams() {
  return resources.map((resource) => ({
    slug: resource.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const resource = resources.find((item) => item.slug === slug);

  if (!resource) {
    return {
      title: "Resource Not Found",
      description: "The requested AURA resource could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: resource.title,
    description: resource.description,
    keywords: [
      resource.category,
      "business intelligence",
      "AI analytics",
      "AURA resources",
    ],
    openGraph: {
      type: "article",
      title: resource.title,
      description: resource.description,
      siteName: "AURA",
      locale: "en_US",
      section: resource.category,
    },
    twitter: {
      card: "summary",
      title: resource.title,
      description: resource.description,
    },
  };
}

export default async function ResourceArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const resource = resources.find((item) => item.slug === slug);

  if (!resource) {
    notFound();
  }

  const Icon = icons[resource.icon];

  return (
    <>
      <SiteHeader />

      <main>
        <section className="border-b border-border/60 bg-muted/20">
          <div className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to resources
            </Link>

            <div className="mt-10 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="rounded-full bg-indigo-500/10 px-3 py-1.5 font-medium text-indigo-500">
                {resource.category}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock3 className="h-3.5 w-3.5" />
                {resource.readTime}
              </span>
              <span>{resource.date}</span>
            </div>

            <h1 className="mt-7 text-4xl font-semibold tracking-tight sm:text-5xl">
              {resource.title}
            </h1>

            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              {resource.description}
            </p>

            <div className="mt-10 flex h-48 items-center justify-center rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/15 via-violet-500/10 to-transparent sm:h-64">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-indigo-500/20 bg-background/80 text-indigo-500 shadow-xl">
                <Icon className="h-9 w-9" />
              </div>
            </div>
          </div>
        </section>

        <article className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
          <div className="space-y-7">
            {resource.content.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-8 text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-border/70 bg-muted/30 p-7 sm:p-9">
            <h2 className="text-xl font-semibold">
              Explore the AURA experience
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              See how a connected business intelligence experience can bring
              metrics, insights, and workflows closer together.
            </p>
            <Link
              href="/dashboard"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Explore the demo
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 border-t border-border/70 pt-8">
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 text-sm font-medium text-indigo-500 hover:text-indigo-400"
            >
              <ArrowLeft className="h-4 w-4" />
              Browse all resources
            </Link>
          </div>
        </article>

        <section className="border-t border-border/60 bg-muted/20">
          <div className="mx-auto max-w-7xl px-6 py-14">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-2xl font-semibold">Continue exploring</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Discover more ideas in the AURA resource library.
                </p>
              </div>
              <Link
                href="/resources"
                className="inline-flex items-center gap-2 text-sm font-medium text-indigo-500 hover:text-indigo-400"
              >
                View all resources
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
