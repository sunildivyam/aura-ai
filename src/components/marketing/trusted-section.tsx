import {
  Database,
  Workflow,
  BarChart3,
  MessageSquareText,
  BrainCircuit,
} from "lucide-react";

const integrations = [
  { label: "Data", icon: Database },
  { label: "Workflows", icon: Workflow },
  { label: "Analytics", icon: BarChart3 },
  { label: "Collaboration", icon: MessageSquareText },
  { label: "AI insights", icon: BrainCircuit },
];

export function TrustedSection() {
  return (
    <section className="trusted-section" id="solutions">
      <p>ONE INTELLIGENCE LAYER. YOUR ENTIRE BUSINESS.</p>

      <div className="integration-list">
        {integrations.map(({ label, icon: Icon }) => (
          <span key={label}>
            <Icon size={17} /> {label}
          </span>
        ))}
      </div>
    </section>
  );
}
