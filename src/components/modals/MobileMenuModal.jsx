import { useRef } from "react";
import { profileData } from "../../data/portfolioData";
import { useDialogController } from "../../hooks/useDialog";
import BrandMark from "../common/BrandMark";

const MOBILE_NAV_ITEMS = [
  { href: "#resume", num: "00", label: "Resume", accent: "& CV" },
  { href: "#projects", num: "01", label: "Projects", accent: "" },
  { href: "#toolkit", num: "02", label: "Toolkit", accent: "" },
  { href: "#about", num: "03", label: "About", accent: "" },
  { href: "#contact", num: "04", label: "Contact", accent: "" },
];

export default function MobileMenuModal({
  isOpen,
  onClose,
  onOpenHire,
  isArchiveOpen = false,
  onNavigateHome,
}) {
  const dialogRef = useRef(null);
  useDialogController(dialogRef, isOpen, onClose);

  const handleNavClick = (e, href) => {
    if (isArchiveOpen && onNavigateHome) {
      e.preventDefault();
      onClose();
      onNavigateHome(href);
      return;
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      id="mobileDialog"
      className="mobile-drawer"
      closedby="any"
      aria-labelledby="mobileMenuTitle"
    >
      <div className="mdrawer-inner">
        <div className="mdrawer-top">
          <div className="mdrawer-brand">
            <BrandMark size={20} variant="nav" />
            <h1 id="mobileMenuTitle">
              {profileData.brandName}
              <span>{profileData.brandExt}</span>
            </h1>
          </div>
          <form method="dialog">
            <button type="submit" className="mdrawer-close" aria-label="Close menu" autoFocus>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </form>
        </div>

        <nav className="mdrawer-nav" aria-label="Mobile">
          {MOBILE_NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={isArchiveOpen ? `/${item.href}` : item.href}
              onClick={(e) => handleNavClick(e, item.href)}
            >
              <span className="mdrawer-num">{item.num}</span>
              <span className="mdrawer-label">
                {item.label}
                {item.accent && <em> {item.accent}</em>}
              </span>
              <svg
                className="mdrawer-arrow"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </a>
          ))}
        </nav>

        <div className="mdrawer-dock">
          <div className="mdrawer-status-row">
            <span className="mdrawer-status">
              <i aria-hidden="true" />
              {profileData.heroStatus}
            </span>
            <span className="mdrawer-loc">{profileData.shortLocation}</span>
          </div>

          <button
            type="button"
            className="btn btn-amber mdrawer-hire"
            onClick={() => {
              onClose();
              setTimeout(onOpenHire, 100);
            }}
          >
            <span>Start a conversation</span>
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </button>

          <div className="mdrawer-socials">
            <a href={profileData.github} target="_blank" rel="me noopener noreferrer">
              GitHub
            </a>
            <a href={profileData.linkedin} target="_blank" rel="me noopener noreferrer">
              LinkedIn
            </a>
            <a href={profileData.instagram} target="_blank" rel="me noopener noreferrer">
              Instagram
            </a>
            <a href={`mailto:${profileData.email}`}>Email</a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
