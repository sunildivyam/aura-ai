import {
  ArrowUpRight,
  BarChart3,
  CreditCard,
  Play,
  Pause,
  Users,
  FileText,
  Clock3,
  Workflow,
} from "lucide-react";

import type { Automation } from "./automation-data";

type AutomationCardProps = {
  automation: Automation;
  onToggle: (id: string) => void;
  onRun: (id: string) => void;
  onDetails: (id: string) => void;
};

const icons = {
  chart: BarChart3,
  users: Users,
  "credit-card": CreditCard,
  report: FileText,
};

export function AutomationCard({
  automation,
  onToggle,
  onRun,
  onDetails,
}: AutomationCardProps) {
  const Icon = icons[automation.icon as keyof typeof icons] ?? Workflow;
  const isActive = automation.status === "active";

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-violet-200 hover:shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
          <Icon size={20} />
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
            isActive
              ? "bg-emerald-50 text-emerald-700"
              : "bg-amber-50 text-amber-700"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isActive ? "bg-emerald-500" : "bg-amber-500"
            }`}
          />
          {isActive ? "Active" : "Paused"}
        </span>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-semibold text-slate-900">{automation.name}</h3>
          <span className="shrink-0 text-[11px] font-medium text-slate-400">
            {automation.category}
          </span>
        </div>

        <p className="mt-2 min-h-[48px] text-sm leading-6 text-slate-500">
          {automation.description}
        </p>
      </div>

      <div className="mt-4 rounded-xl bg-slate-50 p-3">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Trigger
        </p>
        <p className="mt-1 text-xs font-medium leading-5 text-slate-700">
          {automation.trigger}
        </p>
      </div>

      <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <Workflow size={14} />
          {automation.actions.length} steps
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ActivityIcon />
          {automation.executions} runs
        </span>
      </div>

      <div className="mt-auto pt-5">
        <div className="mb-4 flex items-center justify-between text-xs">
          <span className="text-slate-400">Success rate</span>
          <span className="font-semibold text-slate-700">
            {automation.successRate}
          </span>
        </div>

        <div className="flex gap-2 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={() => onToggle(automation.id)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50"
          >
            {isActive ? <Pause size={14} /> : <Play size={14} />}
            {isActive ? "Pause" : "Activate"}
          </button>

          <button
            type="button"
            disabled={!isActive}
            onClick={() => onRun(automation.id)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-950 px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Play size={14} />
            Run now
          </button>

          <button
            type="button"
            onClick={() => onDetails(automation.id)}
            aria-label={`View ${automation.name} details`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900"
          >
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-400">
        <Clock3 size={12} />
        Last run: {automation.lastRun}
      </div>
    </article>
  );
}

function ActivityIcon() {
  return <BarChart3 size={14} />;
}
