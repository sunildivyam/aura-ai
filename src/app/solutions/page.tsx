import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Building2,
  Check,
  ChartNoAxesCombined,
  CircleDollarSign,
  Lightbulb,
  Rocket,
  Target,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Metadata } from "next";

const solutions = [
  {
    id: "founders",
    number: "01",
    audience: "For founders & CEOs",
    title: "See your entire business. Make your next move with confidence.",
    description:
      "Running a business means making decisions across multiple functions. AURA brings your key business metrics together so you can understand what's happening and focus on what matters next.",
    icon: Building2,
    color: "indigo",
    benefits: [
      "Get a unified view of business performance",
      "Understand revenue and customer trends",
      "Identify important changes and opportunities",
      "Spend less time gathering reports",
    ],
    metric: {
      label: "Business performance",
      value: "All in one view",
      detail: "Illustrative dashboard experience",
    },
    insight: {
      title: "Business snapshot",
      description:
        "Revenue and customer activity are trending upward in this illustrative business scenario.",
    },
  },
  {
    id: "finance",
    number: "02",
    audience: "For finance teams",
    title: "Bring financial visibility closer to every decision.",
    description:
      "Understand how revenue, expenses, and business performance connect. AURA provides a centralized experience for exploring financial indicators and identifying trends.",
    icon: CircleDollarSign,
    color: "emerald",
    benefits: [
      "Monitor revenue and expense indicators",
      "Explore financial performance over time",
      "Identify changes in key financial metrics",
      "Make reporting easier to understand",
    ],
    metric: {
      label: "Financial overview",
      value: "$43,000",
      detail: "Illustrative monthly revenue",
    },
    insight: {
      title: "Financial insight",
      description:
        "Compare revenue and expenses over time to understand the direction of your business.",
    },
  },
  {
    id: "operations",
    number: "03",
    audience: "For operations teams",
    title: "Turn operational complexity into a clearer workflow.",
    description:
      "Keep track of important processes, recurring tasks, and operational activity. AURA helps teams visualize workflows and understand where attention may be needed.",
    icon: Workflow,
    color: "violet",
    benefits: [
      "Organize recurring business workflows",
      "Monitor workflow execution status",
      "Identify tasks that need attention",
      "Improve operational visibility",
    ],
    metric: {
      label: "Workflow overview",
      value: "3 active",
      detail: "Illustrative workflow status",
    },
    insight: {
      title: "Operations snapshot",
      description:
        "A centralized view helps teams identify active processes and workflows requiring attention.",
    },
  },
  {
    id: "growth",
    number: "04",
    audience: "For growth teams",
    title: "Understand your customers. Discover opportunities to grow.",
    description:
      "Bring customer and business signals into one place. Explore trends, understand changing patterns, and make more informed growth decisions.",
    icon: Rocket,
    color: "amber",
    benefits: [
      "Understand customer growth trends",
      "Monitor customer and revenue indicators",
      "Explore patterns across business data",
      "Identify opportunities for improvement",
    ],
    metric: {
      label: "Customer growth",
      value: "+8.2%",
      detail: "Illustrative monthly growth",
    },
    insight: {
      title: "Growth insight",
      description:
        "Customer activity and revenue trends can help identify where growth opportunities may exist.",
    },
  },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const colorClasses: any = {
  indigo: {
    icon: "bg-indigo-500/10 text-indigo-500",
    label: "text-indigo-500",
    glow: "from-indigo-500/15",
    border: "border-indigo-500/20",
    dot: "bg-indigo-500",
  },
  emerald: {
    icon: "bg-emerald-500/10 text-emerald-500",
    label: "text-emerald-500",
    glow: "from-emerald-500/15",
    border: "border-emerald-500/20",
    dot: "bg-emerald-500",
  },
  violet: {
    icon: "bg-violet-500/10 text-violet-500",
    label: "text-violet-500",
    glow: "from-violet-500/15",
    border: "border-violet-500/20",
    dot: "bg-violet-500",
  },
  amber: {
    icon: "bg-amber-500/10 text-amber-500",
    label: "text-amber-500",
    glow: "from-amber-500/15",
    border: "border-amber-500/20",
    dot: "bg-amber-500",
  },
};

function SolutionPreview({
  solution,
}: {
  solution: (typeof solutions)[number];
}) {
  const colors = colorClasses[solution.color];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-border/70 bg-card p-5 shadow-xl sm:p-7`}
    >
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${colors.glow} to-transparent opacity-70`}
      />

      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className={`rounded-lg p-2 ${colors.icon}`}>
              <solution.icon className="h-4 w-4" />
            </div>
            <span className="text-sm font-semibold">
              {solution.metric.label}
            </span>
          </div>
          <span className="rounded-full border border-border bg-background/70 px-2.5 py-1 text-xs text-muted-foreground">
            Demo data
          </span>
        </div>

        <div className="mt-8 rounded-xl border border-border/70 bg-background/80 p-5">
          <p className="text-sm text-muted-foreground">
            {solution.metric.label}
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-tight">
            {solution.metric.value}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            {solution.metric.detail}
          </p>

          <div className="mt-6 flex h-20 items-end gap-2">
            {[35, 48, 40, 58, 52, 68, 60, 78, 72, 90, 82, 100].map(
              (height, index) => (
                <div
                  key={index}
                  className={`flex-1 rounded-t-sm ${colors.dot} opacity-${
                    index % 3 === 0 ? "40" : index % 3 === 1 ? "60" : "80"
                  }`}
                  style={{ height: `${height}%` }}
                />
              ),
            )}
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-border/70 bg-background/80 p-4">
          <div className="flex items-center gap-2">
            <Lightbulb className={`h-4 w-4 ${colors.label}`} />
            <p className="text-sm font-semibold">{solution.insight.title}</p>
          </div>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {solution.insight.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: "Business Solutions",
  description:
    "Explore how the AURA platform concept brings business intelligence, analytics, and workflow management together for founders, finance, operations, and growth teams.",
};

export default function SolutionsPage() {
  return (
    <>
      <SiteHeader />

      <main className="overflow-hidden">
        {/* Hero */}
        <section className="relative border-b border-border/60">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.13),transparent_60%)]" />

          <div className="mx-auto max-w-7xl px-6 py-24 text-center sm:py-32">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/5 px-4 py-2 text-sm text-indigo-500">
              <Target className="h-4 w-4" />
              Built around your business goals
            </div>

            <h1 className="mx-auto mt-8 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              One platform.
              <span className="block bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent pb-2">
                Different perspectives. Better decisions.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              Whether you&apos;re leading a business, managing finances,
              coordinating operations, or driving growth, AURA helps bring
              business intelligence into your everyday decisions.
            </p>

            <Link
              href="#business-solutions"
              className="mt-9 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Find your solution
              <ArrowRight className="h-4 w-4" />
            </Link>

            <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { icon: Users, label: "Leadership" },
                { icon: CircleDollarSign, label: "Finance" },
                { icon: Workflow, label: "Operations" },
                { icon: TrendingUp, label: "Growth" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-center gap-2 rounded-xl border border-border/70 bg-card/60 px-3 py-4 text-sm"
                >
                  <item.icon className="h-4 w-4 text-indigo-500" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Solutions navigation */}
        <section
          id="business-solutions"
          className="mx-auto max-w-7xl px-6 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-500">
              Solutions by role
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              What does better visibility mean to you?
            </h2>
            <p className="mt-5 leading-7 text-muted-foreground">
              Start with the challenges your team faces every day.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {solutions.map((solution) => {
              const Icon = solution.icon;
              const colors = colorClasses[solution.color];

              return (
                <Link
                  key={solution.id}
                  href={`#${solution.id}`}
                  className="group rounded-2xl border border-border/70 bg-card p-5 transition-all hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className={`rounded-xl p-3 ${colors.icon}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {solution.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-semibold">{solution.audience}</h3>
                  <div className="mt-4 flex items-center gap-2 text-sm font-medium text-indigo-500">
                    Explore solution
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Detailed solutions */}
        <section className="border-y border-border/60 bg-muted/20">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
            <div className="space-y-24 sm:space-y-32">
              {solutions.map((solution, index) => {
                const Icon = solution.icon;
                const colors = colorClasses[solution.color];

                return (
                  <div
                    key={solution.id}
                    id={solution.id}
                    className={`grid scroll-mt-24 items-center gap-10 lg:grid-cols-2 lg:gap-20 ${
                      index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <div className={`rounded-xl p-3 ${colors.icon}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <span
                          className={`text-sm font-semibold ${colors.label}`}
                        >
                          {solution.audience}
                        </span>
                      </div>

                      <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
                        {solution.title}
                      </h2>

                      <p className="mt-5 leading-7 text-muted-foreground">
                        {solution.description}
                      </p>

                      <ul className="mt-7 space-y-3">
                        {solution.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-3 text-sm"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>

                      <Link
                        href="/dashboard"
                        className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-indigo-500 transition-colors hover:text-indigo-400"
                      >
                        Explore the AURA experience
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>

                    <SolutionPreview solution={solution} />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Cross-team value */}
        <section className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-indigo-500">
                Connected by design
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Your teams see different things. Your business needs one
                picture.
              </h2>
              <p className="mt-5 leading-7 text-muted-foreground">
                Finance looks at performance. Operations looks at execution.
                Growth looks at customers. Leadership looks at the bigger
                picture. AURA is designed to bring these perspectives closer
                together.
              </p>
              <Link
                href="/features"
                className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-indigo-500 hover:text-indigo-400"
              >
                Explore platform capabilities
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-border/70 bg-card p-6 sm:p-8">
              <div className="flex items-center justify-center">
                <div className="rounded-2xl bg-indigo-500/10 p-5 text-indigo-500">
                  <BrainCircuit className="h-8 w-8" />
                </div>
              </div>
              <div className="mx-auto my-5 h-8 w-px bg-border" />
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Building2, label: "Leadership" },
                  { icon: CircleDollarSign, label: "Finance" },
                  { icon: Workflow, label: "Operations" },
                  { icon: ChartNoAxesCombined, label: "Growth" },
                ].map((team) => (
                  <div
                    key={team.label}
                    className="flex items-center gap-3 rounded-xl border border-border/70 bg-muted/30 p-4"
                  >
                    <team.icon className="h-5 w-5 shrink-0 text-indigo-500" />
                    <span className="text-sm font-medium">{team.label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-xl bg-muted/50 p-4 text-center">
                <p className="text-sm font-medium">
                  One connected view of your business
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  AURA platform concept
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 pb-20 sm:pb-24">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 px-7 py-16 text-center text-white sm:px-16">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
              <Zap className="h-6 w-6" />
            </div>
            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Bring your business into focus.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">
              Explore the AURA product experience and see how a connected
              intelligence layer can support better business decisions.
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
