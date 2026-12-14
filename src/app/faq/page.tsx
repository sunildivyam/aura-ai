"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  HelpCircle,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from "lucide-react";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { faqs, faqCategories } from "@/lib/faqs";

export default function FAQPage() {
  const [category, setCategory] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);

  const filteredFAQs = useMemo(() => {
    const query = search.trim().toLowerCase();

    return faqs
      .map((faq, index) => ({ ...faq, originalIndex: index }))
      .filter((faq) => {
        const matchesCategory = category === "All" || faq.category === category;

        const matchesSearch =
          !query ||
          faq.question.toLowerCase().includes(query) ||
          faq.answer.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
      });
  }, [category, search]);

  return (
    <>
      <SiteHeader />

      <main className="overflow-hidden">
        {/* Hero */}
        <section className="relative border-b border-border/60">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.13),transparent_60%)]" />

          <div className="mx-auto max-w-7xl px-6 py-24 text-center sm:py-32">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500">
              <HelpCircle className="h-6 w-6" />
            </div>

            <h1 className="mx-auto mt-7 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Questions?
              <span className="block bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent pb-2">
                We&apos;ve got answers.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-muted-foreground">
              Find answers about the AURA platform, its capabilities,
              integrations, and proposed pricing.
            </p>

            <div className="relative mx-auto mt-9 max-w-xl">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />

              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setOpenQuestion(null);
                }}
                placeholder="Search your question..."
                aria-label="Search frequently asked questions"
                className="h-14 w-full rounded-xl border border-border bg-card pl-12 pr-12 text-sm outline-none shadow-lg shadow-black/[0.02] focus:border-indigo-500"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* FAQ catalogue */}
        <section className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
          <div className="grid items-start gap-10 lg:grid-cols-[260px_1fr] lg:gap-16">
            {/* Categories */}
            <aside>
              <p className="mb-4 text-sm font-semibold">Browse by topic</p>

              <div className="flex gap-2 overflow-x-auto pb-3 lg:flex-col lg:overflow-visible">
                {faqCategories.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setCategory(item);
                      setOpenQuestion(null);
                    }}
                    aria-pressed={category === item}
                    className={`shrink-0 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                      category === item
                        ? "bg-primary text-primary-foreground"
                        : "border border-border/70 bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="mt-8 hidden rounded-2xl border border-border/70 bg-muted/30 p-5 lg:block">
                <MessageCircle className="h-5 w-5 text-indigo-500" />
                <h3 className="mt-4 font-semibold">Still have questions?</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Explore our resources for more information about business
                  intelligence and the AURA concept.
                </p>
                <Link
                  href="/resources"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-indigo-500 hover:text-indigo-400"
                >
                  Browse resources
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>

            {/* Questions */}
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-semibold">
                    {category === "All" ? "All questions" : category}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {filteredFAQs.length} questions
                  </p>
                </div>
              </div>

              {filteredFAQs.length > 0 ? (
                <div className="divide-y divide-border/70 rounded-2xl border border-border/70 bg-card px-5 sm:px-7">
                  {filteredFAQs.map((faq) => {
                    const isOpen = openQuestion === faq.originalIndex;

                    return (
                      <div key={faq.question}>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenQuestion(isOpen ? null : faq.originalIndex)
                          }
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-5 py-6 text-left"
                        >
                          <div>
                            <span className="mb-2 block text-xs font-medium text-indigo-500">
                              {faq.category}
                            </span>
                            <span className="text-sm font-semibold sm:text-base">
                              {faq.question}
                            </span>
                          </div>

                          <ChevronDown
                            className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <p className="max-w-3xl pb-6 text-sm leading-7 text-muted-foreground">
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-border p-12 text-center">
                  <Search className="mx-auto h-8 w-8 text-muted-foreground" />
                  <h3 className="mt-4 font-semibold">No matching questions</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Try another search or choose a different topic.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setCategory("All");
                      setOpenQuestion(0);
                    }}
                    className="mt-5 text-sm font-medium text-indigo-500 hover:text-indigo-400"
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border/60 bg-muted/20 px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500">
              <Sparkles className="h-6 w-6" />
            </div>

            <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready to explore AURA?
            </h2>

            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Discover the product concept and explore how business
              intelligence, AI insights, and workflow automation fit together.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Explore the demo
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-medium hover:bg-muted"
              >
                View pricing
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
