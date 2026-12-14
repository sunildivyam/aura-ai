import Link from "next/link";
import { ArrowLeft, ArrowRight, SearchX } from "lucide-react";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export default function NotFound() {
  return (
    <>
      <SiteHeader />

      <main className="flex min-h-[70vh] flex-1 items-center justify-center px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-500">
            <SearchX className="h-9 w-9" />
          </div>

          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-500">
            Error 404
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Looks like you&apos;ve lost your way.
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-muted-foreground">
            The page you&apos;re looking for doesn&apos;t exist or may have been
            moved. Let&apos;s get you back to exploring AURA.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>

            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-muted"
            >
              Explore dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <p className="mt-10 text-xs text-muted-foreground">
            AURA — The intelligence layer for business.
          </p>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
