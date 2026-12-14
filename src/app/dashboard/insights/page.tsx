import { BrainCircuit, Sparkles } from "lucide-react";

import { InsightSummary } from "@/components/dashboard/insights/insight-summary";
import { AIChatPanel } from "@/components/dashboard/insights/ai-chat-panel";

export default function InsightsPage() {
  return (
    <div className="space-y-7">
      <section>
        <div className="flex items-center gap-2 text-sm font-medium text-violet-700">
          <BrainCircuit size={17} />
          AI Intelligence
        </div>

        <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
              Understand your business better
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Explore business trends, uncover patterns and ask questions about
              your performance using the AURA intelligence experience.
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-3 py-1.5 text-xs font-medium text-violet-700">
            <Sparkles size={14} />
            Illustrative AI experience
          </span>
        </div>
      </section>

      <section>
        <div className="mb-4">
          <h3 className="font-semibold text-slate-900">Business insights</h3>
          <p className="mt-1 text-sm text-slate-500">
            Observations from the illustrative workspace data.
          </p>
        </div>

        <InsightSummary />
      </section>

      <section>
        <div className="mb-4">
          <h3 className="font-semibold text-slate-900">
            Talk to your business data
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Ask questions in natural language and explore sample business
            metrics.
          </p>
        </div>

        <AIChatPanel />
      </section>
    </div>
  );
}
