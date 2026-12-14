import { Database, Sparkles } from "lucide-react";

import { SourcesCatalog } from "@/components/dashboard/sources/sources-catalog";

export default function SourcesPage() {
  return (
    <div className="space-y-7">
      <section>
        <div className="flex items-center gap-2 text-sm font-medium text-violet-700">
          <Database size={17} />
          Data management
        </div>

        <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
              Connect your business ecosystem
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Bring your business tools and data together. Connect your sources
              to build a unified intelligence layer with AURA.
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-3 py-1.5 text-xs font-medium text-violet-700">
            <Sparkles size={14} />
            Integration catalogue demo
          </span>
        </div>
      </section>

      <SourcesCatalog />
    </div>
  );
}
