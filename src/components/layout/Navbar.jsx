import { useEffect, useState } from "react";
import { profileData } from "../../data/portfolioData";
import BrandMark from "../common/BrandMark";

const NAV_ITEMS = [
  { href: "#projects", label: "Projects" },
  { href: "#toolkit", label: "Toolkit" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({
  onOpenHire,
  onOpenMobileMenu,
  onNavigateHome,
  forceSolid = false,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const sections = NAV_ITEMS.map((item) => document.querySelector(item.href)).filter(Boolean);
    if (!("IntersectionObserver" in window) || !sections.length) {
      return () => window.removeEventListener("scroll", onScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId("#" + entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header className={scrolled || forceSolid ? "site-header is-scrolled" : "site-header"}>
      <div className="container nav-inner">
        <a
          href={forceSolid ? "/" : "#top"}
          className="brand"
          aria-label={`${profileData.name} home`}
          onClick={(e) => {
            if (forceSolid && onNavigateHome) {
              e.preventDefault();
              onNavigateHome("#top");
            }
          }}
        >
          <BrandMark size={20} variant="nav" />
          <span>
            {profileData.brandName}
            <span className="brand-ext">{profileData.brandExt}</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={forceSolid ? `/${item.href}` : item.href}
              aria-current={activeId === item.href ? "true" : undefined}
              onClick={(e) => {
                if (forceSolid && onNavigateHome) {
                  e.preventDefault();
                  onNavigateHome(item.href);
                }
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <a
            href={profileData.github}
            target="_blank"
            rel="me noopener noreferrer"
            className="nav-gh"
            aria-label="GitHub profile"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
            </svg>
          </a>
          <button
            type="button"
            className="btn btn-amber btn-sm nav-hire"
            onClick={onOpenHire}
          >
            <span>Hire me</span>
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </button>
          <button
            type="button"
            className="mobile-btn"
            aria-label="Open menu"
            onClick={onOpenMobileMenu}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
