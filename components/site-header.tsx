"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navigation = [
  { label: "Home", id: "top" },
  { label: "About", id: "about" },
  { label: "Properties", id: "properties" },
  { label: "Estates", id: "estates" },
  { label: "Investment", id: "investment" },
  { label: "Empowerment", id: "empowerment" },
  { label: "KINGS-ENERGY", id: "kings-energy" },
  { label: "Contact", id: "contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(
    pathname === "/about" ? "about" : "top",
  );
  const selectedSection = pathname === "/about" ? "about" : activeSection;

  useEffect(() => {
    if (pathname !== "/") return;

    const targets = navigation
      .map(({ id }) => document.getElementById(id))
      .filter((target): target is HTMLElement => target !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top,
          );
        const firstVisible = visibleEntries[0];
        if (firstVisible) setActiveSection(firstVisible.target.id);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const navigationHref = (id: string) => {
    if (id === "about") return "/about";
    if (id === "contact" && pathname === "/about") return "#contact-information";
    return pathname === "/" ? `#${id}` : `/#${id}`;
  };
  const homeHref = pathname === "/" ? "#top" : "/";
  const contactHref =
    pathname === "/about"
      ? "#contact-information"
      : pathname === "/"
        ? "#contact"
        : "/#contact";

  return (
    <header className="site-header">
      <div className="page-shell header-inner">
        <Link
          className="header-brand"
          href={homeHref}
          aria-label="J-KINGS Properties home"
          onClick={() => setActiveSection("top")}
        >
          <Image
            src="/assets/jkplogo.png"
            alt="J-KINGS Properties"
            width={1920}
            height={1351}
            priority
          />
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              aria-current={selectedSection === item.id ? "location" : undefined}
              className={selectedSection === item.id ? "nav-link is-active" : "nav-link"}
              href={navigationHref(item.id)}
              key={item.id}
              onClick={() => setActiveSection(item.id)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link className="header-contact" href={contactHref}>
          Enquire
          <span aria-hidden="true">↗</span>
        </Link>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      <nav
        aria-label="Mobile navigation"
        className={menuOpen ? "mobile-nav is-open" : "mobile-nav"}
        id="mobile-navigation"
        inert={!menuOpen}
      >
        {navigation.map((item) => (
          <Link
            aria-current={selectedSection === item.id ? "location" : undefined}
            className={selectedSection === item.id ? "mobile-nav-link is-active" : "mobile-nav-link"}
            href={navigationHref(item.id)}
            key={item.id}
            onClick={() => {
              setActiveSection(item.id);
              setMenuOpen(false);
            }}
            tabIndex={menuOpen ? 0 : -1}
          >
            {item.label}
            <span aria-hidden="true">↗</span>
          </Link>
        ))}
        <Link
          className="button button-primary mobile-nav-cta"
          href={contactHref}
          onClick={() => setMenuOpen(false)}
        >
          Contact J-KINGS
        </Link>
      </nav>
    </header>
  );
}
