export type AutomationStatus = "active" | "paused";

export type Automation = {
  id: string;
  name: string;
  description: string;
  category: string;
  status: AutomationStatus;
  trigger: string;
  actions: string[];
  executions: number;
  successRate: string;
  lastRun: string;
  icon: string;
};

export const initialAutomations: Automation[] = [
  {
    id: "revenue-alert",
    name: "Revenue milestone alert",
    description: "Notify the team when daily revenue crosses a defined target.",
    category: "Revenue",
    status: "active",
    trigger: "Daily revenue exceeds $10,000",
    actions: [
      "Monitor daily revenue",
      "Evaluate revenue threshold",
      "Send Slack notification",
    ],
    executions: 128,
    successRate: "98.4%",
    lastRun: "18 minutes ago",
    icon: "chart",
  },
  {
    id: "new-customer",
    name: "New customer onboarding",
    description: "Welcome new customers and initiate their onboarding journey.",
    category: "Customers",
    status: "active",
    trigger: "A new customer is created",
    actions: [
      "Detect new customer",
      "Create onboarding record",
      "Send welcome email",
    ],
    executions: 342,
    successRate: "99.1%",
    lastRun: "42 minutes ago",
    icon: "users",
  },
  {
    id: "payment-failure",
    name: "Failed payment recovery",
    description: "Identify failed payments and notify the appropriate team.",
    category: "Finance",
    status: "paused",
    trigger: "A payment fails",
    actions: [
      "Detect payment failure",
      "Identify customer account",
      "Send recovery notification",
    ],
    executions: 86,
    successRate: "94.2%",
    lastRun: "Yesterday",
    icon: "credit-card",
  },
  {
    id: "weekly-report",
    name: "Weekly business report",
    description: "Compile business performance metrics into a weekly summary.",
    category: "Analytics",
    status: "active",
    trigger: "Every Monday at 9:00 AM",
    actions: [
      "Collect business metrics",
      "Generate performance summary",
      "Email weekly report",
    ],
    executions: 52,
    successRate: "100%",
    lastRun: "Monday",
    icon: "report",
  },
];
