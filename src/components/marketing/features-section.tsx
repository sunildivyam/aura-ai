import { ArrowUpRight, BrainCircuit, Workflow, BarChart3 } from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    number: "01",
    title: "AI-powered intelligence",
    description:
      "Explore an AI assistant experience through interactive demo conversations and illustrative business insights.",
  },
  {
    icon: Workflow,
    number: "02",
    title: "Intelligent automation",
    description:
      "Explore configurable business workflow concepts, with interactive controls for managing and simulating workflow activity.",
  },
  {
    icon: BarChart3,
    number: "03",
    title: "Decision-ready analytics",
    description:
      "Explore an illustrative business dashboard that brings revenue, customer activity, and performance indicators into one view.",
  },
];

export function FeaturesSection() {
  return (
    <section className="features-section" id="platform">
      <div className="section-heading">
        <div className="section-eyebrow">BUILT FOR BETTER DECISIONS</div>

        <h2>
          Complexity in the background.
          <br />
          <span>Clarity at the forefront.</span>
        </h2>

        <p>
          Everything your team needs to understand your business, work smarter
          and turn information into action.
        </p>
      </div>

      <div className="feature-grid">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <article className="feature-card" key={feature.number}>
              <div className="feature-top">
                <div className="feature-icon">
                  <Icon size={22} />
                </div>
                <span>{feature.number}</span>
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>

              <a href="#contact" className="feature-link">
                Explore capability <ArrowUpRight size={15} />
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
