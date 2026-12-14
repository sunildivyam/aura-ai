import {
  TrendingUp,
  Users,
  Target,
  ShoppingBag,
  ArrowUpRight,
} from "lucide-react";

const metrics = [
  {
    label: "Total revenue",
    value: "$349,000",
    change: "+12.8%",
    description: "vs. previous month",
    icon: TrendingUp,
  },
  {
    label: "Total customers",
    value: "8,429",
    change: "+8.2%",
    description: "vs. previous month",
    icon: Users,
  },
  {
    label: "Conversion rate",
    value: "3.62%",
    change: "+0.6%",
    description: "vs. previous month",
    icon: Target,
  },
  {
    label: "Average order value",
    value: "$186.40",
    change: "+4.3%",
    description: "vs. previous month",
    icon: ShoppingBag,
  },
];

export function DashboardMetrics() {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;

        return (
          <article
            key={metric.label}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                {metric.label}
              </p>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                <Icon size={18} strokeWidth={1.8} />
              </div>
            </div>

            <p className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
              {metric.value}
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
              <span className="inline-flex items-center gap-0.5 font-semibold text-emerald-600">
                <ArrowUpRight size={14} />
                {metric.change}
              </span>
              <span className="text-slate-400">{metric.description}</span>
            </div>
          </article>
        );
      })}
    </section>
  );
}
