export type FAQCategory =
  | "General"
  | "Platform"
  | "Integrations"
  | "Pricing"
  | "Security";

export const faqCategories = [
  "All",
  "General",
  "Platform",
  "Integrations",
  "Pricing",
  "Security",
] as const;

export const faqs: {
  category: Exclude<FAQCategory, never>;
  question: string;
  answer: string;
}[] = [
  {
    category: "General",
    question: "What is AURA?",
    answer:
      "AURA is an independent SaaS product concept for business intelligence. It brings together business metrics, AI-assisted insight experiences, data source management, and workflow automation in one unified interface.",
  },
  {
    category: "General",
    question: "Who is AURA designed for?",
    answer:
      "AURA is designed around the needs of founders, business leaders, finance teams, operations teams, and growth teams that want a clearer view of business performance.",
  },
  {
    category: "General",
    question: "What problem does AURA aim to solve?",
    answer:
      "Many businesses rely on disconnected tools and fragmented reporting. AURA explores how a unified intelligence experience could make information easier to understand and use.",
  },
  {
    category: "Platform",
    question: "What capabilities does AURA include?",
    answer:
      "The product concept includes business dashboards, AI-assisted insights, data source management, and workflow automation.",
  },
  {
    category: "Platform",
    question: "Can I customize my dashboard?",
    answer:
      "Dashboard customization is part of the proposed product direction. The current demonstration uses illustrative dashboard layouts and data.",
  },
  {
    category: "Platform",
    question: "Does AURA provide AI-powered answers?",
    answer:
      "The demonstration includes a simulated AI chat experience to illustrate how users could explore business questions. It is not connected to a live AI model.",
  },
  {
    category: "Platform",
    question: "Can AURA automate repetitive tasks?",
    answer:
      "Workflow automation is represented in the demonstration through example workflows and local interactions. No live automation engine is currently connected.",
  },
  {
    category: "Integrations",
    question: "Which data sources are represented?",
    answer:
      "The demonstration includes a catalogue featuring Stripe, Shopify, Google Analytics, HubSpot, Salesforce, PostgreSQL, Slack, and Google Sheets.",
  },
  {
    category: "Integrations",
    question: "Are the integrations live?",
    answer:
      "No. The integration catalogue is illustrative. Real connections would require implementing the relevant APIs, authentication flows, and data synchronization.",
  },
  {
    category: "Integrations",
    question: "Can I connect my own database?",
    answer:
      "Database connectivity is part of the product concept. Actual support would depend on the final connector implementation and deployment architecture.",
  },
  {
    category: "Pricing",
    question: "Is there a free plan?",
    answer:
      "The proposed pricing model includes a free Starter tier. This is illustrative pricing for the product concept and is not currently available as a commercial subscription.",
  },
  {
    category: "Pricing",
    question: "What is included in the Growth plan?",
    answer:
      "The proposed Growth plan includes expanded data sources, advanced analytics, an AI insight experience, workflow automation, and additional team capabilities.",
  },
  {
    category: "Pricing",
    question: "Does AURA offer custom Enterprise pricing?",
    answer:
      "The Enterprise concept includes flexible configuration, advanced access controls, onboarding, and support options. Actual commercial terms have not been established.",
  },
  {
    category: "Security",
    question: "How does AURA protect business data?",
    answer:
      "Security is an important architectural consideration for the product concept. Authentication, authorization, encryption, data isolation, and audit capabilities would need to be implemented and verified before handling real customer data.",
  },
  {
    category: "Security",
    question: "Is AURA currently production-ready for sensitive data?",
    answer:
      "No. This is an illustrative product demonstration, not a production service. Do not enter confidential, financial, personal, or other sensitive business information.",
  },
];
