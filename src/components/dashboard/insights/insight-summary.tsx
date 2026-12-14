import { TrendingUp, Users, Lightbulb, ArrowUpRight } from "lucide-react";

const insights = [
  {
    icon: TrendingUp,
    category: "Revenue",
    title: "Revenue momentum is accelerating",
    description:
      "Monthly revenue increased from $25.5k in June to $43k in December in the illustrative dataset.",
    metric: "+68.6%",
    metricLabel: "June to December",
  },
  {
    icon: Users,
    category: "Customers",
    title: "Customer acquisition is growing",
    description:
      "The sample workspace reports 8,429 customers, with an 8.2% increase compared with the previous month.",
    metric: "+8.2%",
    metricLabel: "Monthly growth",
  },
  {
    icon: Lightbulb,
    category: "Operations",
    title: "Revenue is outpacing expenses",
    description:
      "In the sample monthly figures, December revenue is $43k while expenses are $24k.",
    metric: "$19k",
    metricLabel: "December difference",
  },
];

export function InsightSummary() {
  return (
    <section className="grid gap-4 lg:grid-cols-3">
      {insights.map((insight) => {
        const Icon = insight.icon;

        return (
          <article
            key={insight.category}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                <Icon size={19} />
              </div>

              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
                {insight.category}
              </span>
            </div>

            <h3 className="mt-5 text-sm font-semibold leading-5 text-slate-900">
              {insight.title}
            </h3>

            <p className="mt-2 min-h-[72px] text-sm leading-6 text-slate-500">
              {insight.description}
            </p>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
              <div>
                <p className="text-xl font-semibold tracking-tight text-slate-950">
                  {insight.metric}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {insight.metricLabel}
                </p>
              </div>

              <ArrowUpRight size={17} className="text-violet-600" />
            </div>
          </article>
        );
      })}
    </section>
  );
}
