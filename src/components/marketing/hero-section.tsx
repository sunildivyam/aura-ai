import {
  ArrowRight,
  CirclePlay,
  LockKeyhole,
  Layers3,
  Zap,
} from "lucide-react";

import { DashboardPreview } from "./dashboard-preview";

export function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-glow" />

      <div className="hero-content">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          THE INTELLIGENCE LAYER FOR BUSINESS
        </div>

        <h1>
          Your business.
          <br />
          <span>One intelligence layer.</span>
        </h1>

        <p className="hero-description">
          Connect your data, understand what matters, and move your business
          forward with intelligence that works as hard as you do.
        </p>

        <div className="hero-actions">
          <a href="#contact" className="button button-primary">
            Explore the platform <ArrowRight size={16} />
          </a>

          <a href="#platform" className="button button-outline">
            <CirclePlay size={17} /> See how it works
          </a>
        </div>

        <div className="hero-proof">
          <div className="proof-copy">
            <strong>Designed for connected business intelligence</strong>
            <span>An independent product concept brought to life.</span>
          </div>
        </div>
      </div>

      <div className="dashboard-container">
        <DashboardPreview />
      </div>

      <div className="hero-bottom-note">
        <span>
          <LockKeyhole size={13} /> Security-conscious design
        </span>
        <span>
          <Zap size={13} /> AI interaction demo
        </span>
        <span>
          <Layers3 size={13} /> Connected workspace concept
        </span>
      </div>
    </section>
  );
}
