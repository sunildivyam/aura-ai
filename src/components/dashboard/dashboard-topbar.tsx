"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Bell,
  Check,
  ChevronDown,
  CircleHelp,
  Command,
  LayoutDashboard,
  LogOut,
  Search,
  Settings,
  X,
  BrainCircuit,
  Database,
  Workflow,
  BookOpen,
  Globe,
} from "lucide-react";

type Panel = "search" | "notifications" | "profile" | null;

type Notification = {
  id: number;
  title: string;
  description: string;
  time: string;
  read: boolean;
  icon: "workflow" | "database" | "report";
};

const navigationItems = [
  {
    title: "Business overview",
    description: "Dashboard overview and business performance",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "AI Insights",
    description: "Explore AI-powered business insights",
    href: "/dashboard/insights",
    icon: BrainCircuit,
  },
  {
    title: "Data Sources",
    description: "Manage integrations and connected data sources",
    href: "/dashboard/sources",
    icon: Database,
  },
  {
    title: "Workflow Automation",
    description: "Manage automated workflows and activities",
    href: "/dashboard/automations",
    icon: Workflow,
  },
  {
    title: "Settings",
    description: "Manage workspace and account preferences",
    href: "/dashboard/settings",
    icon: Settings,
  },
  {
    title: "Help Center",
    description: "Find guides and product help",
    href: "/dashboard/help",
    icon: CircleHelp,
  },
  {
    title: "Resources",
    description: "Read guides and business resources",
    href: "/resources",
    icon: BookOpen,
  },
  {
    title: "Main website",
    description: "Return to the AURA marketing website",
    href: "/",
    icon: Globe,
  },
];

const pageTitles: Record<string, string> = {
  "/dashboard": "Business overview",
  "/dashboard/insights": "AI Insights",
  "/dashboard/sources": "Data Sources",
  "/dashboard/automations": "Workflow Automation",
  "/dashboard/settings": "Settings",
  "/dashboard/help": "Help Center",
};

const initialNotifications: Notification[] = [
  {
    id: 1,
    title: "Weekly report is ready",
    description: "Your illustrative business summary is available.",
    time: "2 hours ago",
    read: false,
    icon: "report",
  },
  {
    id: 2,
    title: "Data source needs attention",
    description: "The demo Shopify connection needs review.",
    time: "Yesterday",
    read: false,
    icon: "database",
  },
  {
    id: 3,
    title: "Workflow paused",
    description: "Failed payment recovery is currently paused.",
    time: "2 days ago",
    read: true,
    icon: "workflow",
  },
];

function NotificationIcon({ type }: { type: Notification["icon"] }) {
  if (type === "database") return <Database size={17} />;
  if (type === "workflow") return <Workflow size={17} />;
  return <BookOpen size={17} />;
}

export function DashboardTopbar() {
  const pathname = usePathname();
  const [activePanel, setActivePanel] = useState<Panel>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifications, setNotifications] =
    useState<Notification[]>(initialNotifications);
  const [profileMessage, setProfileMessage] = useState("");

  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const notificationTriggerRef = useRef<HTMLButtonElement>(null);
  const profileTriggerRef = useRef<HTMLButtonElement>(null);

  const pageTitle = pageTitles[pathname] ?? "Dashboard";
  const unreadCount = notifications.filter((item) => !item.read).length;

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return navigationItems;

    return navigationItems.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query),
    );
  }, [searchQuery]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setActivePanel(null);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActivePanel(null);
      }

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "m") {
        event.preventDefault();
        setActivePanel("search");
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (activePanel === "search") {
      searchInputRef.current?.focus();
    }
  }, [activePanel]);

  function togglePanel(panel: Exclude<Panel, null>) {
    setActivePanel((current) => (current === panel ? null : panel));
    setProfileMessage("");
  }

  function markNotificationRead(id: number) {
    setNotifications((current) =>
      current.map((item) => (item.id === id ? { ...item, read: true } : item)),
    );
  }

  function markAllNotificationsRead() {
    setNotifications((current) =>
      current.map((item) => ({ ...item, read: true })),
    );
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div
        ref={containerRef}
        className="relative flex h-[72px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
      >
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-400">Workspace</p>
          <h1 className="truncate text-lg font-semibold text-slate-900">
            {pageTitle}
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Global search */}
          <button
            ref={searchTriggerRef}
            type="button"
            onClick={() => togglePanel("search")}
            aria-label="Search dashboard"
            aria-expanded={activePanel === "search"}
            aria-haspopup="dialog"
            aria-controls="dashboard-search-panel"
            className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-500 transition hover:border-slate-300 hover:bg-slate-50"
          >
            <Search size={17} />
            <span className="hidden md:inline">Search</span>
            <span className="hidden items-center gap-1 rounded-md bg-slate-100 px-1.5 py-1 text-[10px] text-slate-500 lg:flex">
              <Command size={11} /> M
            </span>
          </button>

          {/* Notifications */}
          <button
            ref={notificationTriggerRef}
            type="button"
            onClick={() => togglePanel("notifications")}
            aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
            aria-expanded={activePanel === "notifications"}
            aria-haspopup="dialog"
            aria-controls="dashboard-notifications-panel"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-indigo-600 px-1 text-[9px] font-semibold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {/* User profile */}
          <button
            ref={profileTriggerRef}
            type="button"
            onClick={() => togglePanel("profile")}
            aria-label="Open user profile menu"
            aria-expanded={activePanel === "profile"}
            aria-haspopup="dialog"
            aria-controls="dashboard-profile-panel"
            className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 px-2 transition hover:bg-slate-50 sm:px-3"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-700">
              JD
            </span>
            <span className="hidden text-sm font-medium text-slate-700 sm:inline">
              Jordan Davis
            </span>
            <ChevronDown size={15} className="hidden text-slate-400 sm:block" />
          </button>
        </div>

        {/* Search panel */}
        {activePanel === "search" && (
          <div
            id="dashboard-search-panel"
            role="dialog"
            aria-label="Search dashboard pages"
            className="absolute right-4 top-[62px] z-50 w-[calc(100vw-2rem)] max-w-[440px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl sm:right-6 lg:right-8"
          >
            <div className="flex items-center gap-3 border-b border-slate-100 px-4">
              <Search size={18} className="shrink-0 text-slate-400" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search pages and features..."
                aria-label="Search pages and features"
                className="h-14 min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActivePanel(null);
                }}
                aria-label="Close search"
                className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X size={17} />
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto p-2">
              <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                {searchQuery ? "Search results" : "Quick navigation"}
              </p>

              {filteredItems.length > 0 ? (
                filteredItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        setActivePanel(null);
                        setSearchQuery("");
                      }}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-slate-50"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                        <Icon size={17} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-slate-800">
                          {item.title}
                        </span>
                        <span className="block truncate text-xs text-slate-500">
                          {item.description}
                        </span>
                      </span>
                      <ArrowUpRight size={15} className="text-slate-400" />
                    </Link>
                  );
                })
              ) : (
                <p className="px-3 py-8 text-center text-sm text-slate-500">
                  No matching pages found.
                </p>
              )}
            </div>

            <div className="border-t border-slate-100 px-4 py-3">
              <p className="text-[11px] text-slate-400">
                Search covers available AURA pages and features.
              </p>
            </div>
          </div>
        )}

        {/* Notifications panel */}
        {activePanel === "notifications" && (
          <div
            id="dashboard-notifications-panel"
            role="dialog"
            aria-label="Notifications"
            className="absolute right-4 top-[62px] z-50 w-[calc(100vw-2rem)] max-w-[380px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl sm:right-6 lg:right-8"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Notifications
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  {unreadCount} unread notification
                  {unreadCount === 1 ? "" : "s"}
                </p>
              </div>
              <button
                type="button"
                onClick={markAllNotificationsRead}
                disabled={unreadCount === 0}
                className="text-xs font-medium text-indigo-600 transition hover:text-indigo-700 disabled:cursor-not-allowed disabled:text-slate-300"
              >
                Mark all as read
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto">
              {notifications.length > 0 ? (
                notifications.map((notification) => (
                  <button
                    key={notification.id}
                    type="button"
                    onClick={() => markNotificationRead(notification.id)}
                    className={`flex w-full gap-3 border-b border-slate-100 px-4 py-4 text-left transition hover:bg-slate-50 ${
                      notification.read ? "bg-white" : "bg-indigo-50/40"
                    }`}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                      <NotificationIcon type={notification.icon} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="text-sm font-medium text-slate-800">
                          {notification.title}
                        </span>
                        {!notification.read && (
                          <span className="h-2 w-2 shrink-0 rounded-full bg-indigo-600" />
                        )}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-slate-500">
                        {notification.description}
                      </span>
                      <span className="mt-2 block text-[10px] text-slate-400">
                        {notification.time}
                      </span>
                    </span>
                    {notification.read && (
                      <Check
                        size={15}
                        className="mt-1 shrink-0 text-slate-400"
                      />
                    )}
                  </button>
                ))
              ) : (
                <p className="px-4 py-10 text-center text-sm text-slate-500">
                  You are all caught up.
                </p>
              )}
            </div>

            <div className="border-t border-slate-100 px-4 py-3">
              <p className="text-[11px] text-slate-400">
                Illustrative notifications. No live notification service is
                connected.
              </p>
            </div>
          </div>
        )}

        {/* User profile panel */}
        {activePanel === "profile" && (
          <div
            id="dashboard-profile-panel"
            role="dialog"
            aria-label="User profile"
            className="absolute right-4 top-[62px] z-50 w-[calc(100vw-2rem)] max-w-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl sm:right-6 lg:right-8"
          >
            <div className="border-b border-slate-100 px-4 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                  JD
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-slate-900">
                    Jordan Davis
                  </span>
                  <span className="block truncate text-xs text-slate-500">
                    jordan@aura.example
                  </span>
                </span>
              </div>
              <span className="mt-3 inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-500">
                Demo workspace
              </span>
            </div>

            <div className="p-2">
              <Link
                href="/dashboard/settings"
                onClick={() => setActivePanel(null)}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50"
              >
                <Settings size={16} className="text-slate-400" />
                Account settings
              </Link>
              <Link
                href="/dashboard/help"
                onClick={() => setActivePanel(null)}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50"
              >
                <CircleHelp size={16} className="text-slate-400" />
                Help Center
              </Link>
              <Link
                href="/"
                onClick={() => setActivePanel(null)}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50"
              >
                <Globe size={16} className="text-slate-400" />
                Back to main website
                <ArrowUpRight size={14} className="ml-auto text-slate-400" />
              </Link>
            </div>

            <div className="border-t border-slate-100 p-3">
              <button
                type="button"
                onClick={() =>
                  setProfileMessage(
                    "This is a demo session. Authentication and sign-out are not connected.",
                  )
                }
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-500 transition hover:bg-slate-50"
              >
                <LogOut size={16} />
                Sign out
              </button>
              {profileMessage && (
                <p
                  role="status"
                  className="px-3 pt-2 text-xs leading-relaxed text-amber-700"
                >
                  {profileMessage}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
