"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("AURA dashboard error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 py-12">
      <div className="mx-auto max-w-lg text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-amber-500">
          <AlertTriangle className="h-8 w-8" />
        </div>

        <p className="mt-7 text-sm font-semibold uppercase tracking-widest text-amber-500">
          Dashboard error
        </p>

        <h1 className="mt-3 text-2xl font-semibold tracking-tight">
          We couldn&apos;t load this dashboard page.
        </h1>

        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          Something unexpected happened while preparing this experience. Please
          try again.
        </p>

        {error.digest && (
          <p className="mt-3 text-xs text-muted-foreground">
            Reference: {error.digest}
          </p>
        )}

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <RefreshCw className="h-4 w-4" />
            Try again
          </button>

          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-muted"
          >
            <Home className="h-4 w-4" />
            Dashboard overview
          </Link>
        </div>
      </div>
    </div>
  );
}
