"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

function RevenueChartPlaceholder() {
  return (
    <section
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
      aria-label="Revenue analytics loading"
    >
      <div>
        <div className="h-5 w-36 animate-pulse rounded bg-slate-100" />
        <div className="mt-2 h-4 w-52 animate-pulse rounded bg-slate-100" />
      </div>

      <div className="mt-6 flex gap-5">
        <div className="h-3 w-16 animate-pulse rounded bg-slate-100" />
        <div className="h-3 w-16 animate-pulse rounded bg-slate-100" />
      </div>

      <div className="mt-4 h-[280px] w-full animate-pulse rounded-lg bg-slate-50" />

      <div className="mt-3 h-3 w-40 animate-pulse rounded bg-slate-100" />
    </section>
  );
}

const RevenueChart = dynamic(
  () =>
    import("@/components/dashboard/revenue-chart").then(
      (mod) => mod.RevenueChart,
    ),
  {
    ssr: false,
    loading: () => <RevenueChartPlaceholder />,
  },
);

export function RevenueChartLoader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const element = containerRef.current;

    if (!element) return;

    // Load immediately if IntersectionObserver is unavailable.
    if (!("IntersectionObserver" in window)) {
      const frame = requestAnimationFrame(() => {
        setShouldLoad(true);
      });

      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "200px",
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef}>
      {shouldLoad ? <RevenueChart /> : <RevenueChartPlaceholder />}
    </div>
  );
}
