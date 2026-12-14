import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export function CTASection() {
  return (
    <section className="cta-section" id="contact">
      <div className="cta-inner">
        <div className="cta-icon">
          <Sparkles size={23} />
        </div>

        <h2>Make intelligence your advantage.</h2>

        <p>
          One connected platform. Better decisions. A smarter way to move
          forward.
        </p>

        <Link href="/dashboard" className="button button-primary">
          Explore the demo <ArrowRight size={16} />
        </Link>

        <span className="cta-note">
          Independent product concept · Illustrative demonstration
        </span>
      </div>
    </section>
  );
}
