import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Check,
  ChevronDown,
  Command,
  Database,
  Sparkles,
  TrendingUp,
  Workflow,
} from "lucide-react";

const metrics = [
  {
    label: "Total revenue",
    value: "$284,392",
    change: "+12.8%",
    color: "violet",
  },
  {
    label: "Active customers",
    value: "12,840",
    change: "+8.2%",
    color: "blue",
  },
  {
    label: "Conversion rate",
    value: "6.84%",
    change: "+2.4%",
    color: "green",
  },
];

const activities = [
  {
    initials: "AC",
    name: "Acme Corporation",
    action: "Enterprise subscription",
    amount: "+$12,400",
    color: "purple",
  },
  {
    initials: "ST",
    name: "Stellar Technologies",
    action: "Professional subscription",
    amount: "+$4,800",
    color: "blue",
  },
  {
    initials: "NV",
    name: "Nova Ventures",
    action: "Enterprise subscription",
    amount: "+$8,200",
    color: "orange",
  },
];

export function DashboardPreview() {
  return (
    <div className="dashboard-shell">
      <div className="dashboard-window">
        <aside className="dashboard-sidebar">
          <div className="dashboard-brand">
            <span className="dashboard-brand-icon">
              <Command size={17} />
            </span>
            <span>AURA</span>
          </div>

          <div className="workspace-label">WORKSPACE</div>

          <div className="dashboard-nav active">
            <BarChart3 size={16} />
            Overview
          </div>
          <div className="dashboard-nav">
            <Database size={16} />
            Data sources
          </div>
          <div className="dashboard-nav">
            <BrainCircuit size={16} />
            AI insights
          </div>
          <div className="dashboard-nav">
            <Workflow size={16} />
            Automations
          </div>

          <div className="sidebar-bottom">
            <div className="avatar">SK</div>
            <div>
              <div className="profile-name">Sarah Kim</div>
              <div className="profile-role">Admin workspace</div>
            </div>
          </div>
        </aside>

        <div className="dashboard-main">
          <div className="dashboard-topbar">
            <span>Workspace / Overview</span>
            <div className="dashboard-top-actions">
              <span className="live-indicator">
                <span /> Live data
              </span>
              <div className="mini-avatar">SK</div>
            </div>
          </div>

          <div className="dashboard-content">
            <div className="dashboard-heading">
              <div>
                <div className="dashboard-eyebrow">MONDAY, OCTOBER 12</div>
                <h2>
                  Good morning, Sarah <span>✦</span>
                </h2>
                <p>Here&apos;s what&apos;s happening with your business.</p>
              </div>
              <button className="date-button">
                Last 30 days <ChevronDown size={13} />
              </button>
            </div>

            <div className="metric-grid">
              {metrics.map((metric) => (
                <div className="metric-card" key={metric.label}>
                  <div className="metric-label">{metric.label}</div>
                  <div className="metric-value">{metric.value}</div>
                  <div className="metric-change">
                    <TrendingUp size={12} />
                    {metric.change}
                    <span>vs last month</span>
                  </div>
                  <div className={`metric-decoration ${metric.color}`} />
                </div>
              ))}
            </div>

            <div className="dashboard-grid">
              <div className="chart-card">
                <div className="card-heading">
                  <div>
                    <strong>Revenue overview</strong>
                    <p>Performance over time</p>
                  </div>
                  <span className="chart-menu">•••</span>
                </div>
                <div className="chart-total">$284,392</div>
                <div className="chart-caption">
                  <span>↗ 12.8%</span> compared to previous period
                </div>
                <div className="chart-area">
                  <div className="chart-y-labels">
                    <span>$300k</span>
                    <span>$200k</span>
                    <span>$100k</span>
                    <span>$0</span>
                  </div>
                  <svg
                    viewBox="0 0 500 125"
                    className="revenue-chart"
                    role="img"
                    aria-label="Illustrative upward revenue trend chart"
                  >
                    <defs>
                      <linearGradient
                        id="chartFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#8975f5"
                          stopOpacity=".23"
                        />
                        <stop
                          offset="100%"
                          stopColor="#8975f5"
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>
                    {[15, 48, 81, 114].map((y) => (
                      <line
                        key={y}
                        x1="0"
                        y1={y}
                        x2="500"
                        y2={y}
                        stroke="#e9eaf0"
                        strokeDasharray="3 4"
                      />
                    ))}
                    <path
                      d="M0 96 C30 88 45 100 75 76 S125 82 150 62 S190 70 220 47 S265 62 290 39 S330 51 360 28 S410 39 435 15 S475 26 500 5 V125 H0Z"
                      fill="url(#chartFill)"
                    />
                    <path
                      d="M0 96 C30 88 45 100 75 76 S125 82 150 62 S190 70 220 47 S265 62 290 39 S330 51 360 28 S410 39 435 15 S475 26 500 5"
                      fill="none"
                      stroke="#8068ef"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="435"
                      cy="15"
                      r="4"
                      fill="#8068ef"
                      stroke="white"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <div className="chart-months">
                  <span>Sep 15</span>
                  <span>Sep 22</span>
                  <span>Sep 29</span>
                  <span>Oct 06</span>
                  <span>Oct 12</span>
                </div>
              </div>

              <div className="activity-card">
                <div className="card-heading">
                  <div>
                    <strong>Recent activity</strong>
                    <p>Latest transactions</p>
                  </div>
                  <ArrowUpRight size={15} />
                </div>
                <div className="activity-list">
                  {activities.map((activity) => (
                    <div className="activity-item" key={activity.name}>
                      <div className={`activity-avatar ${activity.color}`}>
                        {activity.initials}
                      </div>
                      <div className="activity-details">
                        <strong>{activity.name}</strong>
                        <span>{activity.action}</span>
                      </div>
                      <strong className="activity-amount">
                        {activity.amount}
                      </strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="ai-insight">
              <div className="ai-insight-icon">
                <Sparkles size={17} />
              </div>
              <div className="ai-insight-copy">
                <strong>AURA intelligence noticed something</strong>
                <p>
                  Revenue is trending 12.8% above last month. Your enterprise
                  segment is the strongest contributor.
                </p>
              </div>
              <span className="insight-arrow">
                <ArrowRight size={16} />
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="floating-insight">
        <div className="floating-icon">
          <Sparkles size={16} />
        </div>
        <div>
          <strong>AI insight generated</strong>
          <span>Business performance analyzed</span>
        </div>
        <span className="floating-check">
          <Check size={13} />
        </span>
      </div>
    </div>
  );
}
