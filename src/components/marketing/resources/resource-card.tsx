import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Building2,
  Workflow,
} from "lucide-react";

import type { Resource } from "@/lib/resources";

const icons = {
  analytics: BarChart3,
  ai: BrainCircuit,
  operations: Workflow,
  business: Building2,
};

export function ResourceCard({ resource }: { resource: Resource }) {
  const Icon = icons[resource.icon];

  return (
    <article className="group overflow-hidden rounded-2xl border border-border/70 bg-card transition-all hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-lg">
      <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-500/10 via-violet-500/5 to-transparent">
        <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(var(--color-muted-foreground)_0.7px,transparent_0.7px)] [background-size:16px_16px]" />

        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-indigo-500/20 bg-background/80 text-indigo-500 shadow-xl">
          <Icon className="h-8 w-8" />
        </div>

        {resource.featured && (
          <span className="absolute left-4 top-4 rounded-full bg-indigo-600 px-3 py-1 text-xs font-medium text-white">
            Featured
          </span>
        )}
      </div>

      <div className="p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="rounded-full bg-indigo-500/10 px-3 py-1 font-medium text-indigo-500">
            {resource.category}
          </span>
          <span>{resource.readTime}</span>
        </div>

        <h3 className="mt-5 text-lg font-semibold leading-snug transition-colors group-hover:text-indigo-500">
          {resource.title}
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">
          {resource.description}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4">
          <span className="text-xs text-muted-foreground">{resource.date}</span>

          <Link
            href={`/resources/${resource.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-indigo-500 hover:text-indigo-400"
          >
            Read article
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
