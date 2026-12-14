import { ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";

import { DashboardMetrics } from "@/components/dashboard/dashboard-metrics";
import { RevenueChartLoader } from "@/components/dashboard/revenue-chart-loader";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import { AIInsightCard } from "@/components/dashboard/ai-insight-card";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-500">Welcome back, Jordan</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">
            Your business at a glance
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Here&apos;s what&apos;s happening across your business.
          </p>
        </div>

        <div className="text-sm text-slate-500">
          Demo data · Illustrative workspace
        </div>
      </section>

      <section className="rounded-2xl border border-violet-100 bg-gradient-to-r from-violet-50 to-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
              <Sparkles size={20} />
            </div>

            <div>
              <p className="font-semibold text-slate-900">
                Your AI business assistant
              </p>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">
                Explore your business performance, discover trends and uncover
                opportunities with natural-language insights.
              </p>
            </div>
          </div>

          <Link
            href="/dashboard/insights"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 sm:self-center"
          >
            Explore insights
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <DashboardMetrics />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.8fr)_minmax(280px,1fr)]">
        <RevenueChartLoader />
        <AIInsightCard />
      </div>

      <RecentTransactions />
    </div>
  );
}
