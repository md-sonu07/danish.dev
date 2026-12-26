import { useRef } from "react";
import { useDialogController } from "../../hooks/useDialog";

export default function MobileMenuModal({ isOpen, onClose, onOpenHire }) {
  const dialogRef = useRef(null);
  useDialogController(dialogRef, isOpen, onClose);

  const handleNavClick = () => onClose();

  return (
    <dialog
      ref={dialogRef}
      id="mobileDialog"
      className="modal mobile-dialog"
      closedby="any"
      aria-labelledby="mobileMenuTitle"
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h1
          id="mobileMenuTitle"
          style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 800 }}
        >
          Menu
        </h1>
        <form method="dialog">
          <button type="submit" className="dlg-close" aria-label="Close menu">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </form>
      </div>
      <nav className="mobile-links" aria-label="Mobile">
        <a href="#projects" onClick={handleNavClick}>
          Projects
        </a>
        <a href="#toolkit" onClick={handleNavClick}>
          Toolkit
        </a>
        <a href="#about" onClick={handleNavClick}>
          About
        </a>
        <a href="#contact" onClick={handleNavClick}>
          Contact
        </a>
      </nav>
      <div style={{ marginTop: "0.85rem", paddingTop: "0.85rem", borderTop: "1px solid var(--line)" }}>
        <button
          type="button"
          className="btn btn-amber"
          style={{ width: "100%" }}
          onClick={() => {
            onClose();
            setTimeout(onOpenHire, 90);
          }}
        >
          Hire me
        </button>
      </div>
    </dialog>
  );
}
