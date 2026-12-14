"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("AURA application error:", error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-20">
      <div className="mx-auto max-w-lg text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-amber-500">
          <AlertTriangle className="h-8 w-8" />
        </div>

        <p className="mt-7 text-sm font-semibold uppercase tracking-widest text-amber-500">
          Something went wrong
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          We couldn&apos;t load this experience.
        </h1>

        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          An unexpected error occurred. You can try loading the page again. Your
          experience should be available shortly.
        </p>

        {error.digest && (
          <p className="mt-4 text-xs text-muted-foreground">
            Reference: {error.digest}
          </p>
        )}

        <button
          onClick={() => reset()}
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          <RefreshCw className="h-4 w-4" />
          Try again
        </button>
      </div>
    </main>
  );
}
