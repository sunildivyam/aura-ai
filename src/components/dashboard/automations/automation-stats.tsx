import { Workflow, PlayCircle, PauseCircle, Activity } from "lucide-react";

type AutomationStatsProps = {
  total: number;
  active: number;
  paused: number;
  executions: number;
};

export function AutomationStats({
  total,
  active,
  paused,
  executions,
}: AutomationStatsProps) {
  const stats = [
    {
      label: "Total workflows",
      value: total,
      icon: Workflow,
      color: "bg-violet-50 text-violet-700",
      description: "Configured workflows",
    },
    {
      label: "Active workflows",
      value: active,
      icon: PlayCircle,
      color: "bg-emerald-50 text-emerald-600",
      description: "Currently enabled",
    },
    {
      label: "Paused workflows",
      value: paused,
      icon: PauseCircle,
      color: "bg-amber-50 text-amber-600",
      description: "Temporarily disabled",
    },
    {
      label: "Total executions",
      value: executions.toLocaleString("en-US"),
      icon: Activity,
      color: "bg-blue-50 text-blue-600",
      description: "Illustrative execution count",
    },
  ];

  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <article
            key={stat.label}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-xl ${stat.color}`}
              >
                <Icon size={18} />
              </div>
            </div>

            <p className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
              {stat.value}
            </p>

            <p className="mt-1 text-xs text-slate-400">{stat.description}</p>
          </article>
        );
      })}
    </section>
  );
}
