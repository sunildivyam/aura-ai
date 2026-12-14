import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Brand } from "@/components/layout/brand";
import { MobileNavigation } from "@/components/layout/mobile-navigation";

const navigation = [
  { label: "Platform", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Solutions", href: "/solutions" },
  { label: "Resources", href: "/resources" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
];

export function SiteHeader() {
  return (
    <>
      <div className="announcement">
        <span className="announcement-pill">NEW</span>
        Introducing the next generation of business intelligence
        <ArrowRight size={13} />
      </div>

      <header className="site-header">
        <div className="nav-container">
          <Brand />

          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link href={item.href} key={item.label}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <Link href="/dashboard" className="nav-login">
              Dashboard
            </Link>

            <Link href="/pricing" className="button button-dark button-small">
              Get started <ArrowUpRight size={15} />
            </Link>
          </div>

          <MobileNavigation />
        </div>
      </header>
    </>
  );
}
