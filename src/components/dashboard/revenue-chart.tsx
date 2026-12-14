"use client";

import { ComponentProps, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const monthlyData = [
  { month: "Jan", revenue: 18500, expenses: 11200 },
  { month: "Feb", revenue: 21000, expenses: 12800 },
  { month: "Mar", revenue: 19500, expenses: 11900 },
  { month: "Apr", revenue: 24500, expenses: 14500 },
  { month: "May", revenue: 27000, expenses: 15800 },
  { month: "Jun", revenue: 25500, expenses: 15100 },
  { month: "Jul", revenue: 31000, expenses: 18000 },
  { month: "Aug", revenue: 29500, expenses: 17200 },
  { month: "Sep", revenue: 34000, expenses: 19500 },
  { month: "Oct", revenue: 36500, expenses: 21000 },
  { month: "Nov", revenue: 39000, expenses: 22500 },
  { month: "Dec", revenue: 43000, expenses: 24000 },
];

const sixMonthData = monthlyData.slice(-6);

const formatCurrency = (value: number) => `$${(value / 1000).toFixed(0)}k`;

const tooltipFormatter = (
  value: string | number | readonly (string | number)[] | undefined,
): React.ReactNode => {
  if (typeof value === "number") {
    return `$${value.toLocaleString("en-US")}`;
  }
  if (Array.isArray(value)) {
    return value.join(" - ");
  }
  return value ?? "";
};

export function RevenueChart() {
  const [period, setPeriod] = useState<"6M" | "12M">("12M");

  const data = period === "6M" ? sixMonthData : monthlyData;

  return (
    <section
      aria-labelledby="revenue-chart-title"
      aria-describedby="revenue-chart-description"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h3 id="revenue-chart-title" className="font-semibold text-slate-950">
            Revenue analytics
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Revenue and expenses over time
          </p>
          <p id="revenue-chart-description" className="sr-only">
            Illustrative monthly revenue and expenses in US dollars. Revenue
            ranges from $18,500 in January to $43,000 in December. Expenses
            range from $11,200 to $24,000. Use the six-month and twelve-month
            controls to change the displayed period.
          </p>
        </div>

        <div className="flex w-fit rounded-lg bg-slate-100 p-1">
          {(["6M", "12M"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setPeriod(item)}
              aria-pressed={period === item}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                period === item
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-5">
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <span className="h-2.5 w-2.5 rounded-full bg-violet-600" />
          Revenue
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          Expenses
        </div>
      </div>

      <div className="mt-4 h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 8, left: -18, bottom: 0 }}
          >
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expensesGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#94a3b8" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#94a3b8" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#e2e8f0"
              strokeDasharray="4 4"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
              dy={10}
            />

            <YAxis
              tickFormatter={formatCurrency}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
            />

            <Tooltip
              formatter={tooltipFormatter}
              contentStyle={{
                borderRadius: 12,
                border: "1px solid #e2e8f0",
                boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)",
                fontSize: 12,
              }}
            />

            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#7c3aed"
              strokeWidth={2.5}
              fill="url(#revenueGradient)"
              activeDot={{ r: 5, strokeWidth: 0 }}
            />

            <Area
              type="monotone"
              dataKey="expenses"
              stroke="#94a3b8"
              strokeWidth={2}
              fill="url(#expensesGradient)"
              activeDot={{ r: 4, strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <p className="mt-3 text-xs text-slate-400">
        Illustrative demo figures · USD
      </p>
    </section>
  );
}
