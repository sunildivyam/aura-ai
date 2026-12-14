"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "Platform", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Solutions", href: "/solutions" },
  { label: "Resources", href: "/resources" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
];

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <div className="mobile-navigation">
      <button
        ref={menuButtonRef}
        type="button"
        className="mobile-menu-toggle"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-panel"
        onClick={() => setIsOpen((current) => !current)}
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {isOpen && (
        <nav
          id="mobile-navigation-panel"
          className="mobile-navigation-panel"
          aria-label="Mobile navigation"
        >
          <div className="mobile-navigation-links">
            {navigation.map((item) => (
              <Link href={item.href} key={item.label} onClick={closeMenu}>
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mobile-navigation-actions">
            <Link
              href="/dashboard"
              className="mobile-dashboard-link"
              onClick={closeMenu}
            >
              Dashboard
            </Link>

            <Link
              href="/pricing"
              className="button button-dark"
              onClick={closeMenu}
            >
              Get started <ArrowUpRight size={15} />
            </Link>
          </div>
        </nav>
      )}
    </div>
  );
}
