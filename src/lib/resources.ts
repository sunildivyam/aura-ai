export type ResourceCategory =
  | "Analytics"
  | "Artificial Intelligence"
  | "Operations"
  | "Business Strategy";

export type Resource = {
  slug: string;
  title: string;
  description: string;
  category: ResourceCategory;
  readTime: string;
  date: string;
  featured?: boolean;
  icon: "analytics" | "ai" | "operations" | "business";
  content: string[];
};

export const resources: Resource[] = [
  {
    slug: "business-intelligence-guide",
    title: "A practical guide to business intelligence",
    description:
      "Understand how business intelligence connects data, metrics, and decisions across your organization.",
    category: "Analytics",
    readTime: "8 min read",
    date: "December 2026",
    featured: true,
    icon: "analytics",
    content: [
      "Business intelligence is the practice of turning business data into information that supports better decisions. Rather than relying on disconnected spreadsheets and isolated reports, teams can develop a more complete view of their performance.",
      "Start by identifying the metrics that matter most. Revenue, customer growth, operating costs, and retention are common examples, but the right metrics depend on your business model and goals.",
      "The next step is to connect relevant data sources and establish consistent definitions. When different teams calculate the same metric differently, decision-making becomes difficult.",
      "Finally, make insights accessible. Dashboards, regular reporting, and clear explanations help teams understand what has changed and where further investigation may be useful.",
    ],
  },
  {
    slug: "ai-for-business-decisions",
    title: "How AI can support better business decisions",
    description:
      "Explore practical ways AI can help teams investigate trends, summarize information, and ask better questions.",
    category: "Artificial Intelligence",
    readTime: "6 min read",
    date: "December 2026",
    icon: "ai",
    content: [
      "Artificial intelligence can help business teams interact with information more naturally. Instead of manually exploring every report, users can ask questions and use AI-generated summaries as a starting point for investigation.",
      "One useful application is summarization. AI can help turn large amounts of business information into concise explanations that are easier to review.",
      "Another application is pattern exploration. AI can highlight changes in metrics or suggest areas worth investigating, provided that the underlying data is reliable.",
      "AI should support human judgment rather than replace it. Important decisions still require context, verification, and an understanding of business consequences.",
    ],
  },
  {
    slug: "building-effective-workflows",
    title: "Building more effective business workflows",
    description:
      "Learn how to identify repetitive tasks and structure workflows that reduce operational friction.",
    category: "Operations",
    readTime: "7 min read",
    date: "December 2026",
    icon: "operations",
    content: [
      "Effective workflows make recurring work easier to understand, repeat, and improve. They establish what should happen, who is responsible, and what conditions trigger the next step.",
      "Begin by documenting an existing process. Look for repetitive tasks, manual handoffs, delays, and activities that frequently require follow-up.",
      "Choose a small process to improve first. A notification, a recurring report, or a simple approval workflow can be a useful starting point.",
      "Measure the outcome after introducing a change. Track execution, errors, completion time, and the experience of the people using the workflow.",
    ],
  },
  {
    slug: "choosing-business-metrics",
    title: "Choosing metrics that actually matter",
    description:
      "Move beyond vanity metrics and identify indicators that help you understand business performance.",
    category: "Business Strategy",
    readTime: "5 min read",
    date: "December 2026",
    icon: "business",
    content: [
      "A useful business metric helps answer a specific question. The number of visitors to a website may be interesting, but conversion rate and customer acquisition cost may be more useful for evaluating growth.",
      "Start with your business objectives and work backward. If retention is important, examine repeat purchases, churn, and customer lifetime value.",
      "Avoid tracking too many metrics. A smaller set of meaningful indicators is often easier to understand and act upon than a large dashboard filled with numbers.",
      "Review your metrics regularly. Business priorities change, and the indicators you use should continue to reflect what matters most.",
    ],
  },
  {
    slug: "connecting-business-data",
    title: "Why connected business data matters",
    description:
      "Discover how a connected view of your business can reduce fragmented reporting and improve visibility.",
    category: "Analytics",
    readTime: "6 min read",
    date: "December 2026",
    icon: "analytics",
    content: [
      "Business information often lives in different systems. Finance, customer management, marketing, and operations tools each provide a different perspective.",
      "When information remains disconnected, teams may spend considerable time collecting, reconciling, and interpreting reports.",
      "A connected data approach starts with identifying the sources that are most relevant to your business questions. Data quality, access permissions, and consistent definitions should be considered early.",
      "The objective is not simply to connect every tool. It is to make the information needed for meaningful decisions easier to access.",
    ],
  },
  {
    slug: "from-data-to-action",
    title: "Moving from business data to meaningful action",
    description:
      "A straightforward framework for turning observations into decisions and measurable improvements.",
    category: "Business Strategy",
    readTime: "5 min read",
    date: "December 2026",
    icon: "business",
    content: [
      "Data becomes valuable when it helps someone decide what to do next. A change in revenue, customer activity, or operating costs is a signal that may deserve investigation.",
      "First, understand what changed. Compare the metric with an appropriate baseline and consider the time period, seasonality, and business context.",
      "Next, investigate possible causes. Avoid treating correlation as proof of causation, and validate assumptions with relevant information.",
      "Finally, define an action and a way to measure its result. This creates a feedback loop that helps teams learn and improve over time.",
    ],
  },
];

export const resourceCategories = [
  "All",
  "Analytics",
  "Artificial Intelligence",
  "Operations",
  "Business Strategy",
] as const;
