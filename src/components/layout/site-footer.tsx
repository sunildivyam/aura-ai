import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";

import { Brand } from "@/components/layout/brand";

const footerGroups = [
  {
    title: "Product",
    links: [
      { label: "Platform", href: "/" },
      { label: "Features", href: "/features" },
      { label: "Solutions", href: "/solutions" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Resources", href: "/resources" },
      { label: "FAQ", href: "/faq" },
      { label: "Dashboard", href: "/dashboard" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Brand />

          <p className="footer-description">
            The intelligence layer for business.
            <br />
            Turn information into better decisions.
          </p>

          <span className="footer-demo-label">
            Illustrative product demonstration
          </span>
        </div>

        <div className="footer-navigation">
          {footerGroups.map((group) => (
            <div className="footer-column" key={group.title}>
              <h3>{group.title}</h3>

              <nav aria-label={`${group.title} links`}>
                {group.links.map((link) => (
                  <Link href={link.href} key={link.label}>
                    {link.label}
                    {link.label === "Dashboard" && <ArrowUpRight size={12} />}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 AURA AI. Concept product for demonstration purposes.</p>

        <Link href="/" className="footer-back-top">
          Back to top <ArrowUp size={13} />
        </Link>
      </div>
    </footer>
  );
}
