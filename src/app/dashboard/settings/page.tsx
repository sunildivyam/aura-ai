"use client";

import { useState } from "react";
import {
  UserRound,
  Building2,
  Bell,
  Palette,
  Save,
  Check,
  Monitor,
  Moon,
  Sun,
} from "lucide-react";

function SectionHeading({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6 flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
        <Icon size={19} />
      </div>

      <div>
        <h2 className="text-base font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
    </div>
  );
}

function SaveButton({
  label = "Save changes",
  saved,
  onClick,
}: {
  label?: string;
  saved: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800"
    >
      {saved ? <Check size={15} /> : <Save size={15} />}
      {saved ? "Saved in demo" : label}
    </button>
  );
}

export default function SettingsPage() {
  const [profile, setProfile] = useState({
    name: "Jordan Davis",
    email: "jordan@aura.example",
    role: "Workspace Administrator",
  });

  const [workspace, setWorkspace] = useState({
    name: "Jordan's Workspace",
    timezone: "Asia/Kolkata",
    currency: "USD",
  });

  const [notifications, setNotifications] = useState({
    productUpdates: true,
    weeklyReports: true,
    securityAlerts: true,
    workflowAlerts: false,
    inAppNotifications: true,
  });

  const [appearance, setAppearance] = useState({
    theme: "light",
    compactMode: false,
  });

  const [savedSections, setSavedSections] = useState<string[]>([]);

  function markSaved(section: string) {
    setSavedSections((current) =>
      current.includes(section) ? current : [...current, section],
    );
  }

  function updateNotification(
    key: keyof typeof notifications,
    checked: boolean,
  ) {
    setNotifications((current) => ({
      ...current,
      [key]: checked,
    }));
    setSavedSections((current) =>
      current.filter((section) => section !== "notifications"),
    );
  }

  function updateAppearance(
    key: keyof typeof appearance,
    value: string | boolean,
  ) {
    setAppearance((current) => ({
      ...current,
      [key]: value,
    }));
    setSavedSections((current) =>
      current.filter((section) => section !== "appearance"),
    );
  }

  const isSaved = (section: string) => savedSections.includes(section);

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Page heading */}
      <div>
        <p className="text-sm font-medium text-violet-700">Workspace</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">
          Settings
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Manage your profile, workspace preferences and experience.
        </p>
      </div>

      {/* Profile */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
        <SectionHeading
          icon={UserRound}
          title="Profile"
          description="Your personal information and account details."
        />

        <div className="mb-7 flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-violet-100 text-lg font-semibold text-violet-700">
            {profile.name
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900">
              {profile.name}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Profile avatar preview
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              Full name
            </span>
            <input
              value={profile.name}
              onChange={(event) => {
                setProfile((current) => ({
                  ...current,
                  name: event.target.value,
                }));
                setSavedSections((current) =>
                  current.filter((section) => section !== "profile"),
                );
              }}
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              Email address
            </span>
            <input
              type="email"
              value={profile.email}
              onChange={(event) => {
                setProfile((current) => ({
                  ...current,
                  email: event.target.value,
                }));
                setSavedSections((current) =>
                  current.filter((section) => section !== "profile"),
                );
              }}
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
            />
          </label>

          <label className="block sm:col-span-2">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              Role
            </span>
            <input
              value={profile.role}
              readOnly
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-500 outline-none"
            />
          </label>
        </div>

        <div className="mt-6 flex justify-end">
          <SaveButton
            saved={isSaved("profile")}
            onClick={() => markSaved("profile")}
          />
        </div>
      </section>

      {/* Workspace */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
        <SectionHeading
          icon={Building2}
          title="Workspace preferences"
          description="Customize your business workspace defaults."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block sm:col-span-2">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              Workspace name
            </span>
            <input
              value={workspace.name}
              onChange={(event) => {
                setWorkspace((current) => ({
                  ...current,
                  name: event.target.value,
                }));
                setSavedSections((current) =>
                  current.filter((section) => section !== "workspace"),
                );
              }}
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              Timezone
            </span>
            <select
              value={workspace.timezone}
              onChange={(event) => {
                setWorkspace((current) => ({
                  ...current,
                  timezone: event.target.value,
                }));
                setSavedSections((current) =>
                  current.filter((section) => section !== "workspace"),
                );
              }}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
            >
              <option value="Asia/Kolkata">India Standard Time (IST)</option>
              <option value="America/New_York">Eastern Time (ET)</option>
              <option value="America/Los_Angeles">Pacific Time (PT)</option>
              <option value="Europe/London">London (GMT/BST)</option>
              <option value="Europe/Amsterdam">Central European Time</option>
              <option value="Asia/Singapore">Singapore Time</option>
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              Default currency
            </span>
            <select
              value={workspace.currency}
              onChange={(event) => {
                setWorkspace((current) => ({
                  ...current,
                  currency: event.target.value,
                }));
                setSavedSections((current) =>
                  current.filter((section) => section !== "workspace"),
                );
              }}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
            >
              <option value="USD">USD — US Dollar</option>
              <option value="INR">INR — Indian Rupee</option>
              <option value="EUR">EUR — Euro</option>
              <option value="GBP">GBP — British Pound</option>
              <option value="SGD">SGD — Singapore Dollar</option>
            </select>
          </label>
        </div>

        <div className="mt-6 flex justify-end">
          <SaveButton
            saved={isSaved("workspace")}
            onClick={() => markSaved("workspace")}
          />
        </div>
      </section>

      {/* Notifications */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
        <SectionHeading
          icon={Bell}
          title="Notifications"
          description="Choose which updates you'd like to receive."
        />

        <div className="divide-y divide-slate-100">
          {[
            {
              key: "productUpdates" as const,
              title: "Product updates",
              description: "New features and product announcements.",
            },
            {
              key: "weeklyReports" as const,
              title: "Weekly business reports",
              description: "A summary of your business performance.",
            },
            {
              key: "securityAlerts" as const,
              title: "Security alerts",
              description: "Important account and security notifications.",
            },
            {
              key: "workflowAlerts" as const,
              title: "Workflow alerts",
              description: "Updates when an automation needs attention.",
            },
            {
              key: "inAppNotifications" as const,
              title: "In-app notifications",
              description: "Show relevant updates inside your dashboard.",
            },
          ].map((item) => (
            <label
              key={item.key}
              className="flex cursor-pointer items-center justify-between gap-4 py-4"
            >
              <span>
                <span className="block text-sm font-medium text-slate-800">
                  {item.title}
                </span>
                <span className="mt-1 block text-xs text-slate-500">
                  {item.description}
                </span>
              </span>

              <input
                type="checkbox"
                checked={notifications[item.key]}
                onChange={(event) =>
                  updateNotification(item.key, event.target.checked)
                }
                className="h-4 w-4 shrink-0 accent-violet-600"
              />
            </label>
          ))}
        </div>

        <div className="mt-4 flex justify-end">
          <SaveButton
            saved={isSaved("notifications")}
            onClick={() => markSaved("notifications")}
          />
        </div>
      </section>

      {/* Appearance */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
        <SectionHeading
          icon={Palette}
          title="Appearance"
          description="Choose how the dashboard should look."
        />

        <p className="mb-3 text-sm font-medium text-slate-700">
          Interface theme
        </p>

        <div className="grid grid-cols-3 gap-3">
          {[
            { value: "light", label: "Light", icon: Sun },
            { value: "dark", label: "Dark", icon: Moon },
            { value: "system", label: "System", icon: Monitor },
          ].map((item) => {
            const Icon = item.icon;
            const selected = appearance.theme === item.value;

            return (
              <button
                key={item.value}
                type="button"
                onClick={() => updateAppearance("theme", item.value)}
                aria-pressed={selected}
                className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-sm font-medium transition ${
                  selected
                    ? "border-violet-500 bg-violet-50 text-violet-700 ring-1 ring-violet-500"
                    : "border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Icon size={20} />
                {item.label}
              </button>
            );
          })}
        </div>

        <label className="mt-6 flex cursor-pointer items-center justify-between gap-4 border-t border-slate-100 pt-5">
          <span>
            <span className="block text-sm font-medium text-slate-800">
              Compact mode
            </span>
            <span className="mt-1 block text-xs text-slate-500">
              Use a denser layout to display more information.
            </span>
          </span>

          <input
            type="checkbox"
            checked={appearance.compactMode}
            onChange={(event) =>
              updateAppearance("compactMode", event.target.checked)
            }
            className="h-4 w-4 accent-violet-600"
          />
        </label>

        <div className="mt-6 flex justify-end">
          <SaveButton
            saved={isSaved("appearance")}
            onClick={() => markSaved("appearance")}
          />
        </div>
      </section>

      {/* Demo notice */}
      <div className="rounded-xl border border-violet-100 bg-violet-50/70 p-4">
        <p className="text-xs leading-relaxed text-violet-800">
          <strong>Demo environment:</strong> These settings are interactive
          previews. Changes are held in local component state and are not
          persisted to an account or backend.
        </p>
      </div>
    </div>
  );
}
