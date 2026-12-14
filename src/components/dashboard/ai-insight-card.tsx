import { ArrowUpRight, Lightbulb, Sparkles } from "lucide-react";
import Link from "next/link";

export function AIInsightCard() {
  return (
    <section className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-white p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
          <Sparkles size={18} />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            AI business insight
          </h3>
          <p className="text-xs text-slate-500">Illustrative sample analysis</p>
        </div>
      </div>

      <div className="mt-5 flex gap-3">
        <Lightbulb className="mt-0.5 shrink-0 text-amber-500" size={19} />

        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            Revenue momentum is improving
          </h4>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            In this sample dataset, revenue increases over the final six months
            while expenses grow more slowly. This suggests improving operating
            performance.
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-violet-100 bg-white/80 p-4">
        <p className="text-xs font-medium text-slate-500">
          Suggested next question
        </p>
        <p className="mt-1 text-sm font-medium text-slate-800">
          Which products are contributing most to revenue growth?
        </p>
      </div>

      <Link
        href="/dashboard/insights"
        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-violet-700 hover:text-violet-900"
      >
        Explore AI insights
        <ArrowUpRight size={16} />
      </Link>
    </section>
  );
}
