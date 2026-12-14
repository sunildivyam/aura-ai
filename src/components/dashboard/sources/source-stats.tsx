import { CheckCircle2, Plug, AlertCircle } from "lucide-react";

type SourceStatsProps = {
  connected: number;
  available: number;
  attention: number;
};

export function SourceStats({
  connected,
  available,
  attention,
}: SourceStatsProps) {
  const stats = [
    {
      label: "Connected sources",
      value: connected,
      description: "Active in this demo",
      icon: CheckCircle2,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Available integrations",
      value: available,
      description: "Ready to connect",
      icon: Plug,
      iconClass: "bg-violet-50 text-violet-600",
    },
    {
      label: "Needs attention",
      value: attention,
      description: "Requires review",
      icon: AlertCircle,
      iconClass: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <section className="grid gap-4 sm:grid-cols-3">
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
                className={`flex h-9 w-9 items-center justify-center rounded-xl ${stat.iconClass}`}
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
