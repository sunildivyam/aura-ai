"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  HelpCircle,
  Minus,
  Sparkles,
  Zap,
  ShieldCheck,
  Building2,
  Gauge,
} from "lucide-react";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

type BillingPeriod = "monthly" | "annual";

const plans = [
  {
    name: "Starter",
    description: "A simple starting point for understanding your business.",
    monthlyPrice: 0,
    annualPrice: 0,
    priceLabel: "Free",
    suffix: "forever",
    cta: "Get started",
    popular: false,
    icon: Zap,
    features: [
      "1 workspace",
      "Up to 2 data sources",
      "Business overview dashboard",
      "Basic business metrics",
      "7-day data history",
      "Community support",
    ],
  },
  {
    name: "Growth",
    description: "More intelligence and control as your business grows.",
    monthlyPrice: 49,
    annualPrice: 39,
    priceLabel: null,
    suffix: "per user / month",
    cta: "Start with Growth",
    popular: true,
    icon: Sparkles,
    features: [
      "Everything in Starter",
      "Unlimited data sources",
      "Advanced business analytics",
      "AI-powered insight experience",
      "Workflow automation",
      "90-day data history",
      "Team collaboration",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    description: "Flexible capabilities for complex organizations.",
    monthlyPrice: null,
    annualPrice: null,
    priceLabel: "Custom",
    suffix: "tailored to your needs",
    cta: "Explore Enterprise demo",
    popular: false,
    icon: Building2,
    features: [
      "Everything in Growth",
      "Custom workspace configuration",
      "Advanced access controls",
      "Custom data retention options",
      "Dedicated onboarding",
      "Enterprise support",
      "Custom implementation options",
      "Flexible commercial agreements",
    ],
  },
];

const comparisonGroups = [
  {
    title: "Platform",
    rows: [
      {
        feature: "Workspaces",
        starter: "1",
        growth: "Unlimited",
        enterprise: "Custom",
      },
      {
        feature: "Data sources",
        starter: "2",
        growth: "Unlimited",
        enterprise: "Custom",
      },
      {
        feature: "Business dashboard",
        starter: true,
        growth: true,
        enterprise: true,
      },
      {
        feature: "Advanced analytics",
        starter: false,
        growth: true,
        enterprise: true,
      },
      {
        feature: "Data history",
        starter: "7 days",
        growth: "90 days",
        enterprise: "Custom",
      },
    ],
  },
  {
    title: "Intelligence & automation",
    rows: [
      {
        feature: "AI insight experience",
        starter: false,
        growth: true,
        enterprise: true,
      },
      {
        feature: "Natural-language queries",
        starter: false,
        growth: true,
        enterprise: true,
      },
      {
        feature: "Workflow automation",
        starter: false,
        growth: true,
        enterprise: true,
      },
      {
        feature: "Custom workflows",
        starter: false,
        growth: false,
        enterprise: true,
      },
    ],
  },
  {
    title: "Support & administration",
    rows: [
      {
        feature: "Community support",
        starter: true,
        growth: true,
        enterprise: true,
      },
      {
        feature: "Priority support",
        starter: false,
        growth: true,
        enterprise: true,
      },
      {
        feature: "Advanced access controls",
        starter: false,
        growth: false,
        enterprise: true,
      },
      {
        feature: "Dedicated onboarding",
        starter: false,
        growth: false,
        enterprise: true,
      },
    ],
  },
];

const faqs = [
  {
    question: "Can I start with AURA for free?",
    answer:
      "The proposed Starter plan is designed as a free entry point. It includes a limited workspace, a small number of data sources, and basic business visibility.",
  },
  {
    question: "Can I change my plan later?",
    answer:
      "The proposed pricing model allows customers to move between plans as their business requirements change. Actual plan changes would depend on the final billing implementation.",
  },
  {
    question: "What happens when I choose annual billing?",
    answer:
      "The concept pricing shows a lower monthly equivalent for annual billing. The Growth plan is illustrated at $39 per user per month when billed annually, compared with $49 monthly.",
  },
  {
    question: "Does AURA connect to my existing business tools?",
    answer:
      "AURA's product concept includes a data source catalogue for tools such as Stripe, Shopify, Google Analytics, HubSpot, and other systems. Real integrations would require implementation and authorization.",
  },
  {
    question: "Does the Enterprise plan include custom requirements?",
    answer:
      "The Enterprise concept is intended for organizations with more complex configuration, access control, support, and implementation requirements.",
  },
  {
    question: "Can I cancel my subscription?",
    answer:
      "Cancellation terms would be defined as part of the final commercial and subscription policy. No live subscription service is currently connected to this demonstration.",
  },
];

function Price({ amount, period }: { amount: number | null; period: string }) {
  if (amount === null) {
    return (
      <div>
        <span className="text-4xl font-semibold tracking-tight">Custom</span>
        <p className="mt-2 text-xs text-muted-foreground">{period}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-medium">$</span>
        <span className="text-5xl font-semibold tracking-tight">{amount}</span>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">{period}</p>
    </div>
  );
}

function FeatureValue({ value }: { value: boolean | string }) {
  if (typeof value === "boolean") {
    return value ? (
      <Check className="mx-auto h-4 w-4 text-emerald-500" />
    ) : (
      <Minus className="mx-auto h-4 w-4 text-muted-foreground/50" />
    );
  }

  return <span className="text-sm text-muted-foreground">{value}</span>;
}

export default function PricingPage() {
  const [billing, setBilling] = useState<BillingPeriod>("monthly");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const isAnnual = billing === "annual";

  return (
    <>
      <SiteHeader />

      <main className="overflow-hidden">
        {/* Hero */}
        <section className="relative border-b border-border/60">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.13),transparent_60%)]" />

          <div className="mx-auto max-w-7xl px-6 pb-16 pt-24 text-center sm:pt-32">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/5 px-4 py-2 text-sm text-indigo-500">
              <Sparkles className="h-4 w-4" />
              Simple, transparent pricing
            </div>

            <h1 className="mx-auto mt-8 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              The right intelligence.
              <span className="block bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent pb-2">
                The right plan for your growth.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              Start with what you need today. Explore more capabilities as your
              business evolves.
            </p>

            {/* Billing switch */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <div className="inline-flex rounded-xl border border-border bg-card p-1">
                <button
                  type="button"
                  onClick={() => setBilling("monthly")}
                  aria-pressed={!isAnnual}
                  className={`rounded-lg px-5 py-2.5 text-sm font-medium transition-all ${
                    !isAnnual
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBilling("annual")}
                  aria-pressed={isAnnual}
                  className={`rounded-lg px-5 py-2.5 text-sm font-medium transition-all ${
                    isAnnual
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Annually
                </button>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-600">
                <Sparkles className="h-3.5 w-3.5" />
                Save 20% with annual billing
              </span>
            </div>
          </div>
        </section>

        {/* Pricing cards */}
        <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
          <div className="grid items-stretch gap-6 lg:grid-cols-3">
            {plans.map((plan) => {
              const Icon = plan.icon;
              const amount = isAnnual ? plan.annualPrice : plan.monthlyPrice;

              return (
                <div
                  key={plan.name}
                  className={`relative flex flex-col rounded-2xl border p-7 transition-all ${
                    plan.popular
                      ? "border-indigo-500/60 bg-card shadow-xl shadow-indigo-500/10 lg:-translate-y-2"
                      : "border-border/70 bg-card"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold text-white">
                      MOST POPULAR
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <div
                      className={`rounded-xl p-3 ${
                        plan.popular
                          ? "bg-indigo-500/10 text-indigo-500"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="text-xl font-semibold">{plan.name}</h2>
                  </div>

                  <p className="mt-4 min-h-12 text-sm leading-6 text-muted-foreground">
                    {plan.description}
                  </p>

                  <div className="mt-7 min-h-24">
                    {plan.priceLabel ? (
                      <div>
                        <span className="text-4xl font-semibold tracking-tight">
                          {plan.priceLabel}
                        </span>
                        <p className="mt-2 text-xs text-muted-foreground">
                          {plan.suffix}
                        </p>
                      </div>
                    ) : (
                      <Price
                        amount={amount}
                        period={
                          isAnnual
                            ? "per user / month, billed annually"
                            : "per user / month, billed monthly"
                        }
                      />
                    )}
                  </div>

                  <Link
                    href="/dashboard"
                    aria-label={`Explore the ${plan.name} plan in the AURA demo`}
                    className={`mt-6 flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
                      plan.popular
                        ? "bg-primary text-primary-foreground hover:opacity-90"
                        : "border border-border bg-background hover:bg-muted"
                    }`}
                  >
                    {plan.cta}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>

                  <div className="my-7 border-t border-border/70" />

                  <p className="text-sm font-semibold">What&apos;s included</p>

                  <ul className="mt-5 flex-1 space-y-4">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-muted-foreground"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-center text-xs leading-6 text-muted-foreground">
            Illustrative pricing for an independent product concept. No
            subscriptions or payments are currently processed.
          </p>
        </section>

        {/* Comparison table */}
        <section className="border-y border-border/60 bg-muted/20">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-indigo-500">
                Compare plans
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Understand what&apos;s included.
              </h2>
              <p className="mt-5 leading-7 text-muted-foreground">
                Compare capabilities across the three proposed AURA plans.
              </p>
            </div>

            <div className="mt-12 overflow-x-auto rounded-2xl border border-border/70 bg-card">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border/70">
                    <th className="w-[40%] p-5 text-sm font-semibold">
                      Features
                    </th>
                    <th className="p-5 text-center text-sm font-semibold">
                      Starter
                    </th>
                    <th className="bg-indigo-500/5 p-5 text-center text-sm font-semibold text-indigo-500">
                      Growth
                    </th>
                    <th className="p-5 text-center text-sm font-semibold">
                      Enterprise
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {comparisonGroups.map((group) => (
                    <Fragment key={group.title}>
                      <tr className="border-y border-border/70 bg-muted/40">
                        <td
                          colSpan={4}
                          className="px-5 py-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground"
                        >
                          {group.title}
                        </td>
                      </tr>

                      {group.rows.map((row) => (
                        <tr
                          key={`${group.title}-${row.feature}`}
                          className="border-b border-border/50 last:border-0"
                        >
                          <td className="p-5 text-sm">{row.feature}</td>
                          <td className="p-5 text-center">
                            <FeatureValue value={row.starter} />
                          </td>
                          <td className="bg-indigo-500/[0.03] p-5 text-center">
                            <FeatureValue value={row.growth} />
                          </td>
                          <td className="p-5 text-center">
                            <FeatureValue value={row.enterprise} />
                          </td>
                        </tr>
                      ))}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Trust / value section */}
        <section className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "Designed with clarity",
                description:
                  "Understand what each plan includes before making a decision.",
              },
              {
                icon: Gauge,
                title: "Room to grow",
                description:
                  "Choose a starting point and explore additional capabilities as your needs evolve.",
              },
              {
                icon: Building2,
                title: "Enterprise flexibility",
                description:
                  "A proposed enterprise tier for organizations with more advanced requirements.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border/70 bg-card p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-border/60 bg-muted/20">
          <div className="mx-auto max-w-3xl px-6 py-20 sm:py-24">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500">
                <HelpCircle className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
                Frequently asked questions
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                A few things you might want to know before choosing a plan.
              </p>
            </div>

            <div className="mt-10 divide-y divide-border/70 rounded-2xl border border-border/70 bg-card px-6">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;

                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-5 py-5 text-left"
                    >
                      <span className="text-sm font-semibold">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <p className="max-w-2xl pb-5 text-sm leading-7 text-muted-foreground">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 px-7 py-16 text-center text-white sm:px-16">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
              <Sparkles className="h-6 w-6" />
            </div>
            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Start with clarity. Grow with intelligence.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">
              Explore the AURA experience and see how a connected view of your
              business could help you make better decisions.
            </p>
            <Link
              href="/dashboard"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-50"
            >
              Explore the demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
