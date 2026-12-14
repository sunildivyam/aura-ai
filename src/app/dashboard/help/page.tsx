"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  BookOpen,
  LayoutDashboard,
  BrainCircuit,
  Database,
  Workflow,
  UserRound,
  ChevronDown,
  ArrowRight,
  MessageCircle,
  Sparkles,
  LifeBuoy,
} from "lucide-react";

const categories = [
  "All topics",
  "Getting Started",
  "Dashboard",
  "AI Insights",
  "Data Sources",
  "Automations",
  "Account",
] as const;

type Category = (typeof categories)[number];

const articles = [
  {
    id: 1,
    category: "Getting Started",
    title: "Getting started with AURA",
    description: "Learn your way around the AURA workspace.",
    icon: Sparkles,
    content: [
      "AURA is a business intelligence demonstration platform designed to bring business information, AI-assisted insights and workflows into one workspace.",
      "Start with the Overview page to explore the sample business metrics. Then visit AI Insights, Data Sources and Automations to understand the different areas of the product.",
      "The current workspace uses illustrative data. Connecting services or changing settings does not communicate with external systems.",
    ],
  },
  {
    id: 2,
    category: "Dashboard",
    title: "Understanding your business overview",
    description: "Explore metrics, performance indicators and trends.",
    icon: LayoutDashboard,
    content: [
      "The Business Overview provides a snapshot of key business performance indicators, including revenue, customers and conversion metrics.",
      "These metrics are illustrative sample data. They are intended to demonstrate how an analytics dashboard can present business information.",
      "Use the sidebar to navigate to more detailed analytics and operational sections.",
    ],
  },
  {
    id: 3,
    category: "AI Insights",
    title: "Using AI Insights",
    description: "Understand the AI-assisted insight experience.",
    icon: BrainCircuit,
    content: [
      "The AI Insights workspace presents sample business observations and a conversational interface.",
      "You can enter a question in the chat panel and explore the demonstration responses.",
      "Responses are predefined examples rather than outputs from a live AI model. Do not use them as verified business recommendations.",
    ],
  },
  {
    id: 4,
    category: "Data Sources",
    title: "Managing data sources",
    description: "Explore the integrations catalogue.",
    icon: Database,
    content: [
      "The Data Sources section contains a catalogue of example integrations, including analytics, commerce, CRM and communication services.",
      "Use the category filters and search to explore the catalogue. The Connect and Disconnect controls demonstrate possible connection states.",
      "No OAuth authentication, external API connection or real data synchronization takes place in this demonstration.",
    ],
  },
  {
    id: 5,
    category: "Automations",
    title: "Understanding workflow automation",
    description: "Explore sample workflows and their states.",
    icon: Workflow,
    content: [
      "The Automations section contains illustrative workflows for revenue alerts, customer onboarding, payment recovery and business reporting.",
      "You can explore workflow details, change their active or paused states, and trigger demonstration runs.",
      "These actions update local interface state only. They do not execute real business processes.",
    ],
  },
  {
    id: 6,
    category: "Account",
    title: "Managing workspace settings",
    description: "Customize your workspace preferences.",
    icon: UserRound,
    content: [
      "Visit Settings to explore profile information, workspace preferences, notification options and appearance preferences.",
      "The settings controls demonstrate a possible account configuration experience.",
      "Changes are held in local component state and are not saved to a user account or backend.",
    ],
  },
];

const quickLinks = [
  {
    title: "Business overview",
    description: "Review your business metrics.",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "AI Insights",
    description: "Explore AI-assisted analysis.",
    href: "/dashboard/insights",
    icon: BrainCircuit,
  },
  {
    title: "Data Sources",
    description: "Browse available integrations.",
    href: "/dashboard/sources",
    icon: Database,
  },
  {
    title: "Automations",
    description: "Explore sample workflows.",
    href: "/dashboard/automations",
    icon: Workflow,
  },
  {
    title: "Settings",
    description: "Manage workspace preferences.",
    href: "/dashboard/settings",
    icon: UserRound,
  },
];

export default function HelpCenterPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All topics");
  const [expandedArticle, setExpandedArticle] = useState<number | null>(1);

  const filteredArticles = useMemo(() => {
    const query = search.trim().toLowerCase();

    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === "All topics" || article.category === activeCategory;

      const matchesSearch =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.description.toLowerCase().includes(query) ||
        article.content.join(" ").toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-slate-950 px-6 py-10 text-white sm:px-10 sm:py-14">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10">
            <LifeBuoy size={23} />
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
            AURA Support
          </p>

          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            How can we help you?
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Find answers, explore product guides and learn how to get more from
            your AURA workspace.
          </p>

          <div className="relative mt-7">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search help articles..."
              aria-label="Search help articles"
              className="h-12 w-full rounded-xl border border-white/10 bg-white px-11 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-violet-400"
            />
          </div>
        </div>
      </section>

      {/* Category filters */}
      <section>
        <div className="mb-4">
          <h2 className="text-base font-semibold text-slate-900">
            Browse help topics
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Explore guides by product area.
          </p>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => {
            const active = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={active}
                className={`shrink-0 rounded-lg border px-3.5 py-2 text-xs font-medium transition ${
                  active
                    ? "border-violet-600 bg-violet-600 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-violet-200 hover:text-violet-700"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Help articles */}
      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Help articles
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {filteredArticles.length} articles available
            </p>
          </div>

          <BookOpen size={19} className="text-slate-400" />
        </div>

        <div className="space-y-3">
          {filteredArticles.map((article) => {
            const Icon = article.icon;
            const expanded = expandedArticle === article.id;

            return (
              <article
                key={article.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedArticle(expanded ? null : article.id)
                  }
                  aria-expanded={expanded}
                  className="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-slate-50 sm:p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                    <Icon size={19} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-violet-700">
                      {article.category}
                    </span>

                    <h3 className="mt-1 text-sm font-semibold text-slate-900">
                      {article.title}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      {article.description}
                    </p>
                  </div>

                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-slate-400 transition-transform ${
                      expanded ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {expanded && (
                  <div className="border-t border-slate-100 px-5 py-5 sm:pl-[76px]">
                    <div className="max-w-3xl space-y-3">
                      {article.content.map((paragraph, index) => (
                        <p
                          key={index}
                          className="text-sm leading-7 text-slate-600"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}

          {filteredArticles.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
              <Search size={24} className="mx-auto text-slate-400" />
              <h3 className="mt-3 text-sm font-semibold text-slate-900">
                No articles found
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Try a different search term or select another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All topics");
                }}
                className="mt-4 text-xs font-semibold text-violet-700 hover:text-violet-800"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Quick links */}
      <section>
        <div className="mb-4">
          <h2 className="text-base font-semibold text-slate-900">
            Explore your workspace
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Jump directly to a product area.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-violet-200 hover:shadow-sm"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-600 transition-colors group-hover:bg-violet-50 group-hover:text-violet-700">
                  <Icon size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-slate-800">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.description}
                  </p>
                </div>

                <ArrowRight
                  size={15}
                  className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-violet-600"
                />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Contact support */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
              <MessageCircle size={21} />
            </div>

            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Still need help?
              </h2>
              <p className="mt-1 max-w-lg text-sm leading-relaxed text-slate-500">
                Have a question about AURA? This demonstration includes a
                preview of the support experience.
              </p>
              <p className="mt-2 text-xs text-slate-400">
                Support contact functionality is not connected.
              </p>
            </div>
          </div>

          <Link
            href="/faq"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-violet-200 hover:text-violet-700"
          >
            Visit FAQ <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* Demo disclosure */}
      <p className="pb-4 text-center text-xs text-slate-400">
        AURA Help Center · Illustrative product demonstration
      </p>
    </div>
  );
}
