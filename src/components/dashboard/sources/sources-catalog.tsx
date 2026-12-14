"use client";

import { useMemo, useState } from "react";
import {
  Search,
  X,
  Database,
  RefreshCw,
  CheckCircle2,
  Info,
} from "lucide-react";

import { SourceStats } from "./source-stats";
import { SourceCard } from "./source-card";
import {
  initialSources,
  sourceCategories,
  type Integration,
} from "./source-data";

export function SourcesCatalog() {
  const [sources, setSources] = useState<Integration[]>(initialSources);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All sources");
  const [selectedSourceId, setSelectedSourceId] = useState<string | null>(null);

  const connected = sources.filter(
    (source) => source.status === "connected",
  ).length;

  const available = sources.filter(
    (source) => source.status === "available",
  ).length;

  const attention = sources.filter(
    (source) => source.status === "attention",
  ).length;

  const filteredSources = useMemo(() => {
    const query = search.trim().toLowerCase();

    return sources.filter((source) => {
      const matchesCategory =
        activeCategory === "All sources" || source.category === activeCategory;

      const matchesSearch =
        !query ||
        source.name.toLowerCase().includes(query) ||
        source.category.toLowerCase().includes(query) ||
        source.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [sources, search, activeCategory]);

  const selectedSource = sources.find(
    (source) => source.id === selectedSourceId,
  );

  function toggleConnection(id: string) {
    setSources((current) =>
      current.map((source) => {
        if (source.id !== id) return source;

        const isConnected = source.status === "connected";

        return {
          ...source,
          status: isConnected ? "available" : "connected",
          lastSync: isConnected
            ? "Not connected"
            : "Just now · Demo connection",
        };
      }),
    );
  }

  function resetDemoConnections() {
    setSources(initialSources);
    setSelectedSourceId(null);
  }

  return (
    <div className="space-y-6">
      <SourceStats
        connected={connected}
        available={available}
        attention={attention}
      />

      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h3 className="font-semibold text-slate-900">
              Integration catalogue
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Explore the tools and data sources available in AURA.
            </p>
          </div>

          <button
            type="button"
            onClick={resetDemoConnections}
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50"
          >
            <RefreshCw size={14} />
            Reset demo
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-4">
          <div className="relative">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search integrations..."
              aria-label="Search integrations"
              className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-800 outline-none transition-colors placeholder:text-slate-400 focus:border-violet-300 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {sourceCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                  activeCategory === category
                    ? "bg-slate-950 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedSource && (
        <section
          aria-label="Integration details"
          className="rounded-2xl border border-violet-200 bg-violet-50/50 p-5 sm:p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-100 bg-white text-sm font-bold text-violet-700">
                {selectedSource.initials}
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-violet-700">
                  Integration details
                </p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">
                  {selectedSource.name}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {selectedSource.description}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedSourceId(null)}
              aria-label="Close integration details"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-white"
            >
              <X size={17} />
            </button>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-violet-100 bg-white p-4">
              <p className="text-xs text-slate-500">Connection status</p>
              <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-800">
                {selectedSource.status === "connected" ? (
                  <CheckCircle2 size={16} className="text-emerald-600" />
                ) : (
                  <Info size={16} className="text-amber-600" />
                )}
                {selectedSource.status === "connected"
                  ? "Connected in demo"
                  : selectedSource.status === "attention"
                    ? "Needs attention"
                    : "Not connected"}
              </p>
            </div>

            <div className="rounded-xl border border-violet-100 bg-white p-4">
              <p className="text-xs text-slate-500">Last sync</p>
              <p className="mt-2 text-sm font-semibold text-slate-800">
                {selectedSource.lastSync}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-xs font-medium text-slate-500">
              Data capabilities
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {selectedSource.capabilities.map((capability) => (
                <span
                  key={capability}
                  className="rounded-full border border-violet-100 bg-white px-3 py-1.5 text-xs text-slate-600"
                >
                  {capability}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-4 text-xs leading-5 text-slate-400">
            This is an illustrative integration profile. No external credentials
            or live data are connected.
          </p>
        </section>
      )}

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-slate-900">
              Available integrations
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {filteredSources.length} of {sources.length} sources
            </p>
          </div>
          <Database size={19} className="text-slate-400" />
        </div>

        {filteredSources.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredSources.map((source) => (
              <SourceCard
                key={source.id}
                source={source}
                onToggle={toggleConnection}
                onDetails={setSelectedSourceId}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <Search size={24} className="mx-auto text-slate-400" />
            <h3 className="mt-3 font-semibold text-slate-900">
              No integrations found
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Try another search term or category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All sources");
              }}
              className="mt-4 text-sm font-semibold text-violet-700 hover:text-violet-900"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      <p className="text-center text-xs leading-5 text-slate-400">
        AURA integration catalogue · Illustrative product demonstration.
        Connection actions update local demo state only.
      </p>
    </div>
  );
}
