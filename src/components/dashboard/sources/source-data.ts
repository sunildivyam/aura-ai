export type SourceStatus = "connected" | "available" | "attention";

export type Integration = {
  id: string;
  name: string;
  initials: string;
  category: string;
  description: string;
  status: SourceStatus;
  lastSync: string;
  capabilities: string[];
};

export const initialSources: Integration[] = [
  {
    id: "stripe",
    name: "Stripe",
    initials: "S",
    category: "Payments",
    description: "Bring payment, subscription and transaction data into AURA.",
    status: "connected",
    lastSync: "12 minutes ago",
    capabilities: ["Payments", "Subscriptions", "Revenue"],
  },
  {
    id: "shopify",
    name: "Shopify",
    initials: "Sh",
    category: "Commerce",
    description: "Explore orders, products and ecommerce performance.",
    status: "connected",
    lastSync: "28 minutes ago",
    capabilities: ["Orders", "Products", "Customers"],
  },
  {
    id: "google-analytics",
    name: "Google Analytics",
    initials: "GA",
    category: "Analytics",
    description: "Understand traffic, acquisition and website engagement.",
    status: "connected",
    lastSync: "45 minutes ago",
    capabilities: ["Traffic", "Acquisition", "Engagement"],
  },
  {
    id: "hubspot",
    name: "HubSpot",
    initials: "H",
    category: "CRM",
    description:
      "Bring customer relationships, leads and sales pipelines together.",
    status: "attention",
    lastSync: "Connection needs attention",
    capabilities: ["Contacts", "Leads", "Sales pipeline"],
  },
  {
    id: "salesforce",
    name: "Salesforce",
    initials: "SF",
    category: "CRM",
    description: "Explore customer accounts, opportunities and sales activity.",
    status: "available",
    lastSync: "Not connected",
    capabilities: ["Accounts", "Opportunities", "Sales"],
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    initials: "PG",
    category: "Database",
    description: "Connect structured application and operational data.",
    status: "available",
    lastSync: "Not connected",
    capabilities: ["SQL data", "Application data", "Reporting"],
  },
  {
    id: "slack",
    name: "Slack",
    initials: "Sl",
    category: "Productivity",
    description: "Bring business conversations and team activity into context.",
    status: "available",
    lastSync: "Not connected",
    capabilities: ["Messages", "Channels", "Team activity"],
  },
  {
    id: "google-sheets",
    name: "Google Sheets",
    initials: "GS",
    category: "Productivity",
    description: "Explore spreadsheet-based reports and business data.",
    status: "available",
    lastSync: "Not connected",
    capabilities: ["Spreadsheets", "Reports", "Business data"],
  },
];

export const sourceCategories = [
  "All sources",
  "Payments",
  "Commerce",
  "Analytics",
  "CRM",
  "Database",
  "Productivity",
];
