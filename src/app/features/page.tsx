import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Check,
  Database,
  Gauge,
  Lightbulb,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

const capabilities = [
  {
    icon: BarChart3,
    number: "01",
    title: "Business intelligence",
    description:
      "Bring your business metrics together in one clear, illustrative business view. Understand performance without switching between disconnected tools.",
    points: [
      "Unified business performance dashboard",
      "Revenue, customer, and expense tracking",
      "Flexible reporting and trend analysis",
    ],
    tag: "See the whole picture",
  },
  {
    icon: BrainCircuit,
    number: "02",
    title: "AI-powered insights",
    description:
      "Move beyond dashboards and discover what your data is telling you. Ask questions in plain language and explore meaningful business patterns.",
    points: [
      "Natural-language business questions",
      "Automated insight summaries",
      "Trend and anomaly discovery",
    ],
    tag: "Turn data into decisions",
  },
  {
    icon: Database,
    number: "03",
    title: "Connected data sources",
    description:
      "Bring information from your business tools into one intelligence layer, creating a more complete picture of your operations.",
    points: [
      "Centralized integration catalogue",
      "Organized data source management",
      "Connection status visibility",
    ],
    tag: "One connected ecosystem",
  },
  {
    icon: Workflow,
    number: "04",
    title: "Workflow automation",
    description:
      "Reduce repetitive work with business workflows designed around important events, operational tasks, and recurring reports.",
    points: [
      "Event-based workflow concepts",
      "Execution and status monitoring",
      "Centralized workflow management",
    ],
    tag: "Make work flow better",
  },
];

const advantages = [
  {
    icon: Gauge,
    title: "Clarity without complexity",
    description:
      "A focused interface that makes important business information easier to understand and act on.",
  },
  {
    icon: Zap,
    title: "Designed for speed",
    description:
      "Move between business metrics, insights, and workflows without unnecessary friction.",
  },
  {
    icon: ShieldCheck,
    title: "Built with enterprise thinking",
    description:
      "A modular product experience designed around clear information architecture and scalable workflows.",
  },
];

function FeatureVisual({
  type,
}: {
  type: "analytics" | "ai" | "data" | "automation";
}) {
  if (type === "analytics") {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#111827] p-5 shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Revenue overview</p>
            <p className="mt-1 text-3xl font-semibold text-white">$128,430</p>
          </div>
          <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-400">
            +18.6%
          </span>
        </div>
        <div className="mt-8 flex h-36 items-end gap-2">
          {[32, 45, 38, 58, 48, 70, 62, 82, 72, 95, 80, 100].map(
            (height, index) => (
              <div
                key={index}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-indigo-600/50 to-indigo-400"
                style={{ height: `${height}%` }}
              />
            ),
          )}
        </div>
        <div className="mt-4 flex justify-between text-xs text-slate-500">
          <span>Jan</span>
          <span>Mar</span>
          <span>May</span>
          <span>Jul</span>
          <span>Sep</span>
          <span>Dec</span>
        </div>
      </div>
    );
  }

  if (type === "ai") {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#111827] p-5 shadow-2xl">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <div className="rounded-xl bg-violet-500/15 p-2">
            <Sparkles className="h-5 w-5 text-violet-400" />
          </div>
          <div>
            <p className="text-sm font-medium text-white">AURA Intelligence</p>
            <p className="text-xs text-slate-400">Business analysis</p>
          </div>
          <span className="ml-auto rounded-full bg-emerald-400/10 px-2 py-1 text-xs text-emerald-400">
            Demo
          </span>
        </div>
        <div className="mt-5 rounded-xl bg-white/5 p-4">
          <p className="text-xs text-slate-400">Your question</p>
          <p className="mt-2 text-sm text-white">
            What is driving our revenue growth?
          </p>
        </div>
        <div className="mt-4 flex gap-3">
          <div className="mt-1 rounded-lg bg-violet-500/15 p-2">
            <BrainCircuit className="h-4 w-4 text-violet-400" />
          </div>
          <div>
            <p className="text-sm font-medium text-white">
              Revenue is trending up
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Your illustrative data shows stronger customer activity and
              improved revenue performance over the selected period.
            </p>
            <div className="mt-3 inline-flex items-center gap-2 text-xs text-violet-300">
              <Lightbulb className="h-4 w-4" />
              Suggested area to investigate
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "data") {
    const sources = [
      { name: "Stripe", category: "Payments", color: "bg-violet-500" },
      { name: "Shopify", category: "Commerce", color: "bg-emerald-500" },
      {
        name: "Google Analytics",
        category: "Analytics",
        color: "bg-amber-500",
      },
    ];

    return (
      <div className="rounded-2xl border border-white/10 bg-[#111827] p-5 shadow-2xl">
        <div className="flex items-center justify-between">
          <p className="font-medium text-white">Connected sources</p>
          <span className="text-xs text-slate-400">Illustrative</span>
        </div>
        <div className="mt-5 space-y-3">
          {sources.map((source) => (
            <div
              key={source.name}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3"
            >
              <div className={`h-9 w-9 rounded-lg ${source.color}`} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-white">{source.name}</p>
                <p className="text-xs text-slate-400">{source.category}</p>
              </div>
              <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Connected
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-xl border border-dashed border-white/15 p-4 text-center">
          <Database className="mx-auto h-5 w-5 text-slate-400" />
          <p className="mt-2 text-xs text-slate-400">
            Bring your business data together
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#111827] p-5 shadow-2xl">
      <div className="flex items-center justify-between">
        <p className="font-medium text-white">Workflow overview</p>
        <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-xs text-emerald-400">
          Demo mode
        </span>
      </div>
      <div className="mt-5 space-y-3">
        {[
          {
            title: "New customer onboarding",
            status: "Active",
            count: "342 runs",
          },
          {
            title: "Revenue milestone alert",
            status: "Active",
            count: "128 runs",
          },
          {
            title: "Weekly business report",
            status: "Active",
            count: "52 runs",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-white">{item.title}</p>
              <span className="text-xs text-emerald-400">{item.status}</span>
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
              <span>{item.count}</span>
              <span className="flex items-center gap-1">
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                Demo workflow
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: "Platform Features",
  description:
    "Explore AURA's business intelligence, AI assistant experience, data source management, analytics, and workflow automation capabilities.",
};

export default function FeaturesPage() {
  return (
    <>
      <SiteHeader />

      <main className="overflow-hidden">
        {/* Hero */}
        <section className="relative border-b border-border/60">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.13),transparent_60%)]" />

          <div className="mx-auto max-w-7xl px-6 py-24 text-center sm:py-32">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/5 px-4 py-2 text-sm text-indigo-500">
              <Sparkles className="h-4 w-4" />
              One platform. More possibilities.
            </div>

            <h1 className="mx-auto mt-8 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Everything your business needs.
              <span className="block bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent pb-2">
                Connected by intelligence.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              From understanding your numbers to discovering opportunities and
              streamlining work, AURA brings your business intelligence
              experience into one place.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Explore the platform
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#platform"
                className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-muted"
              >
                Back to overview
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Capability overview */}
        <section className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-500">
              The AURA platform
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Four capabilities. One intelligence layer.
            </h2>
            <p className="mt-5 leading-7 text-muted-foreground">
              AURA brings together the essential building blocks of a more
              informed, connected, and efficient business.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="group rounded-2xl border border-border/70 bg-card p-6 transition-all hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl bg-indigo-500/10 p-3 text-indigo-500">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                  <p className="mt-6 text-sm font-medium text-indigo-500">
                    {item.tag}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Detailed features */}
        <section className="border-y border-border/60 bg-muted/20">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
            <div className="mx-auto mb-16 max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-indigo-500">
                Explore the capabilities
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                From raw data to meaningful action.
              </h2>
              <p className="mt-5 leading-7 text-muted-foreground">
                Explore how each part of the AURA experience contributes to a
                more connected view of your business.
              </p>
            </div>

            <div className="space-y-20 sm:space-y-28">
              {capabilities.map((item, index) => {
                const Icon = item.icon;
                const visualTypes = [
                  "analytics",
                  "ai",
                  "data",
                  "automation",
                ] as const;

                return (
                  <div
                    key={item.number}
                    className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-20 ${
                      index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-indigo-500/10 p-3 text-indigo-500">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-sm font-medium text-indigo-500">
                          Capability {item.number}
                        </span>
                      </div>

                      <h3 className="mt-6 text-3xl font-semibold tracking-tight">
                        {item.title}
                      </h3>
                      <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
                        {item.description}
                      </p>

                      <ul className="mt-7 space-y-3">
                        {item.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-sm"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <Link
                        href="/dashboard"
                        className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-indigo-500 transition-colors hover:text-indigo-400"
                      >
                        Explore AURA
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>

                    <FeatureVisual type={visualTypes[index]} />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Advantages */}
        <section className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-500">
              Thoughtfully designed
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Powerful capabilities. A simpler experience.
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {advantages.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                  <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 pb-20 sm:pb-24">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 px-7 py-16 text-center text-white sm:px-16">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
              <MessageSquareText className="h-6 w-6" />
            </div>
            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              See your business from a different perspective.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">
              Explore the AURA experience and discover what a connected
              intelligence platform could look like for your business.
            </p>
            <Link
              href="/dashboard"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-50"
            >
              Explore the demo
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
