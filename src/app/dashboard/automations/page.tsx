import { Workflow, Sparkles } from "lucide-react";

import { AutomationManager } from "@/components/dashboard/automations/automation-manager";

export default function AutomationsPage() {
  return (
    <div className="space-y-7">
      <section>
        <div className="flex items-center gap-2 text-sm font-medium text-violet-700">
          <Workflow size={17} />
          Workflow automation
        </div>

        <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
              Make your business work smarter
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Automate repetitive operations, streamline workflows and keep your
              business moving with intelligent automation.
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-3 py-1.5 text-xs font-medium text-violet-700">
            <Sparkles size={14} />
            Automation demo
          </span>
        </div>
      </section>

      <AutomationManager />
    </div>
  );
}
