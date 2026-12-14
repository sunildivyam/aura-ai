"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BrainCircuit,
  Database,
  Workflow,
  Settings,
  CircleHelp,
  Command,
  ArrowUpRight,
} from "lucide-react";

const navigation = [
  {
    label: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "AI Insights",
    href: "/dashboard/insights",
    icon: BrainCircuit,
  },
  {
    label: "Data Sources",
    href: "/dashboard/sources",
    icon: Database,
  },
  {
    label: "Automations",
    href: "/dashboard/automations",
    icon: Workflow,
  },
];

const supportNavigation = [
  {
    label: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
  {
    label: "Help center",
    href: "/dashboard/help",
    icon: CircleHelp,
  },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/dashboard") {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-slate-200 bg-white md:min-h-screen md:w-64 md:border-b-0 md:border-r">
      {/* Brand */}
      <div className="flex h-16 items-center gap-2 border-b border-slate-100 px-6">
        <Link
          href="/"
          aria-label="AURA home — back to website"
          className="flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-950 text-white">
            <Command size={17} />
          </div>

          <span className="text-lg font-semibold tracking-tight text-slate-950">
            aura<span className="text-violet-600">.</span>
          </span>
        </Link>

        <span className="ml-auto rounded-md border border-slate-200 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
          Demo
        </span>
      </div>

      {/* Navigation */}
      <div className="flex gap-1 overflow-x-auto p-3 md:flex-1 md:flex-col md:gap-1">
        <p className="hidden px-3 pb-2 pt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 md:block">
          Workspace
        </p>

        {navigation.map(({ label, href, icon: Icon }) => {
          const active = isActive(href);

          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-violet-50 text-violet-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
              }`}
            >
              <Icon size={18} strokeWidth={1.8} />
              {label}
            </Link>
          );
        })}

        {/* Support navigation */}
        <div className="flex shrink-0 gap-1 md:mt-auto md:flex-col">
          <p className="hidden px-3 pb-2 pt-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 md:block">
            Support
          </p>

          {supportNavigation.map(({ label, href, icon: Icon }) => {
            const active = isActive(href);

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-violet-50 text-violet-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                }`}
              >
                <Icon size={18} strokeWidth={1.8} />
                {label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* User and website link */}
      <div className="hidden border-t border-slate-100 p-4 md:block">
        <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-xs font-semibold text-violet-700">
            JD
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-800">
              Jordan Davis
            </p>
            <p className="truncate text-xs text-slate-500">Demo workspace</p>
          </div>
        </div>

        <Link
          href="/"
          className="mt-3 flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-violet-700"
        >
          <ArrowUpRight size={14} />
          Back to main website
        </Link>
      </div>
    </aside>
  );
}
