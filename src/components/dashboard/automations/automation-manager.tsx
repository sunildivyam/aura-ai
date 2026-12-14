"use client";

import { useMemo, useState } from "react";
import {
  X,
  Play,
  Pause,
  Workflow,
  CheckCircle2,
  Clock3,
  Zap,
} from "lucide-react";

import { AutomationStats } from "./automation-stats";
import { AutomationCard } from "./automation-card";
import { initialAutomations, type Automation } from "./automation-data";

type Filter = "all" | "active" | "paused";

export function AutomationManager() {
  const [automations, setAutomations] =
    useState<Automation[]>(initialAutomations);

  const [filter, setFilter] = useState<Filter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [activityMessage, setActivityMessage] = useState("");

  const active = automations.filter((item) => item.status === "active").length;

  const paused = automations.filter((item) => item.status === "paused").length;

  const executions = automations.reduce(
    (total, item) => total + item.executions,
    0,
  );

  const filteredAutomations = useMemo(
    () =>
      automations.filter((item) => {
        if (filter === "all") return true;
        return item.status === filter;
      }),
    [automations, filter],
  );

  const selectedAutomation = automations.find((item) => item.id === selectedId);

  function toggleAutomation(id: string) {
    const target = automations.find((item) => item.id === id);

    if (!target) return;

    const nextStatus = target.status === "active" ? "paused" : "active";

    setAutomations((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status: nextStatus } : item,
      ),
    );

    setActivityMessage(
      `${target.name} ${nextStatus === "active" ? "activated" : "paused"} in demo mode.`,
    );
  }

  function runAutomation(id: string) {
    const target = automations.find((item) => item.id === id);

    if (!target || target.status !== "active") return;

    setAutomations((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              executions: item.executions + 1,
              lastRun: "Just now · Demo run",
            }
          : item,
      ),
    );

    setActivityMessage(`${target.name} executed successfully in demo mode.`);
  }

  const filters: { label: string; value: Filter; count: number }[] = [
    { label: "All workflows", value: "all", count: automations.length },
    { label: "Active", value: "active", count: active },
    { label: "Paused", value: "paused", count: paused },
  ];

  return (
    <div className="space-y-6">
      <AutomationStats
        total={automations.length}
        active={active}
        paused={paused}
        executions={executions}
      />

      {activityMessage && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 size={17} />
            {activityMessage}
          </span>

          <button
            type="button"
            onClick={() => setActivityMessage("")}
            aria-label="Dismiss notification"
            className="rounded-md p-1 hover:bg-emerald-100"
          >
            <X size={15} />
          </button>
        </div>
      )}

      <section>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-semibold text-slate-900">Your workflows</h3>
            <p className="mt-1 text-sm text-slate-500">
              Manage and monitor your business automations.
            </p>
          </div>

          <div className="flex w-fit rounded-lg bg-slate-100 p-1">
            {filters.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setFilter(item.value)}
                aria-pressed={filter === item.value}
                className={`rounded-md px-3 py-2 text-xs font-medium transition-colors ${
                  filter === item.value
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {item.label}
                <span className="ml-1.5 opacity-60">{item.count}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredAutomations.map((automation) => (
            <AutomationCard
              key={automation.id}
              automation={automation}
              onToggle={toggleAutomation}
              onRun={runAutomation}
              onDetails={setSelectedId}
            />
          ))}
        </div>

        {filteredAutomations.length === 0 && (
          <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <Workflow size={24} className="mx-auto text-slate-400" />
            <p className="mt-3 font-semibold text-slate-900">
              No workflows found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              There are no workflows in this category.
            </p>
          </div>
        )}
      </section>

      {selectedAutomation && (
        <section className="rounded-2xl border border-violet-200 bg-white p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                <Workflow size={19} />
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-violet-700">
                  Workflow details
                </p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">
                  {selectedAutomation.name}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedAutomation.description}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label="Close workflow details"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
            >
              <X size={17} />
            </button>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Workflow trigger
              </p>

              <div className="mt-3 flex items-center gap-3 rounded-xl border border-slate-200 p-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Zap size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Trigger event
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedAutomation.trigger}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">Executions</p>
                  <p className="mt-1 text-xl font-semibold text-slate-900">
                    {selectedAutomation.executions}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">Success rate</p>
                  <p className="mt-1 text-xl font-semibold text-slate-900">
                    {selectedAutomation.successRate}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Action sequence
              </p>

              <div className="mt-3 space-y-0">
                {selectedAutomation.actions.map((action, index) => (
                  <div key={action} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full border border-violet-100 bg-violet-50 text-xs font-semibold text-violet-700">
                        {index + 1}
                      </div>

                      {index !== selectedAutomation.actions.length - 1 && (
                        <div className="my-1 h-7 w-px bg-slate-200" />
                      )}
                    </div>

                    <div className="pb-5 pt-1">
                      <p className="text-sm font-medium text-slate-700">
                        {action}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <p className="flex items-center gap-2 text-xs text-slate-500">
              <Clock3 size={14} />
              Last run: {selectedAutomation.lastRun}
            </p>

            <button
              type="button"
              onClick={() => toggleAutomation(selectedAutomation.id)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              {selectedAutomation.status === "active" ? (
                <>
                  <Pause size={14} />
                  Pause workflow
                </>
              ) : (
                <>
                  <Play size={14} />
                  Activate workflow
                </>
              )}
            </button>
          </div>

          <p className="mt-3 text-xs text-slate-400">
            Workflow configuration and execution history are illustrative.
            Changes are held in local component state.
          </p>
        </section>
      )}

      <p className="text-center text-xs leading-5 text-slate-400">
        AURA workflow automation · Illustrative product demonstration. Run and
        activation actions do not execute real business operations.
      </p>
    </div>
  );
}
