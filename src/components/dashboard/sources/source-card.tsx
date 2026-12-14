import { Clock3, ExternalLink, Plug, RefreshCw } from "lucide-react";

import type { Integration } from "./source-data";

type SourceCardProps = {
  source: Integration;
  onToggle: (id: string) => void;
  onDetails: (id: string) => void;
};

const statusStyles = {
  connected: {
    label: "Connected · Demo",
    className: "bg-emerald-50 text-emerald-700",
    dotClass: "bg-emerald-500",
  },
  available: {
    label: "Available",
    className: "bg-slate-100 text-slate-600",
    dotClass: "bg-slate-400",
  },
  attention: {
    label: "Needs attention",
    className: "bg-amber-50 text-amber-700",
    dotClass: "bg-amber-500",
  },
};

export function SourceCard({ source, onToggle, onDetails }: SourceCardProps) {
  const status = statusStyles[source.status];

  const isConnected = source.status === "connected";
  const needsAttention = source.status === "attention";

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-violet-200 hover:shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 text-sm font-bold tracking-tight text-slate-700">
          {source.initials}
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${status.className}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${status.dotClass}`} />
          {status.label}
        </span>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-semibold text-slate-900">{source.name}</h3>
          <span className="text-[11px] font-medium text-slate-400">
            {source.category}
          </span>
        </div>

        <p className="mt-2 min-h-[48px] text-sm leading-6 text-slate-500">
          {source.description}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {source.capabilities.map((capability) => (
          <span
            key={capability}
            className="rounded-md bg-slate-50 px-2 py-1 text-[10px] font-medium text-slate-500"
          >
            {capability}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-5">
        <div className="mb-4 flex items-center gap-1.5 text-xs text-slate-400">
          <Clock3 size={13} />
          {source.lastSync}
        </div>

        <div className="flex items-center gap-2 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={() => onToggle(source.id)}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold transition-colors ${
              isConnected
                ? "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                : needsAttention
                  ? "bg-amber-600 text-white hover:bg-amber-700"
                  : "bg-slate-950 text-white hover:bg-slate-800"
            }`}
          >
            {isConnected ? (
              <>
                <RefreshCw size={14} />
                Disconnect
              </>
            ) : needsAttention ? (
              <>
                <RefreshCw size={14} />
                Reconnect
              </>
            ) : (
              <>
                <Plug size={14} />
                Connect
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onDetails(source.id)}
            aria-label={`View ${source.name} details`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900"
          >
            <ExternalLink size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}
