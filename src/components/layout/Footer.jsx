import { profileData } from "../../data/portfolioData";
import BrandMark from "../common/BrandMark";

export default function Footer({ onOpenHire, onCopyEmail }) {
  return (
    <footer id="contact" className="matte-navy footer-band">
      <div className="container">
        <div className="hero-icon" aria-hidden="true">
          <BrandMark size={38} variant="tile" />
        </div>
        <h2 className="footer-title">
          Let&rsquo;s work <span className="ital">together.</span>
        </h2>
        <p className="footer-sub">
          Open to internships, full-stack developer roles, and freelance projects.
        </p>

        <div className="footer-actions">
          <button type="button" className="btn btn-white" onClick={onCopyEmail}>
            {profileData.email}
          </button>
          <button type="button" className="btn btn-amber" onClick={onOpenHire}>
            Send message
          </button>
        </div>

        <div className="footer-contact-meta">
          <a href={profileData.phoneHref}>{profileData.phone}</a>
          <span>{profileData.location}</span>
          <a href={profileData.github} target="_blank" rel="me noopener noreferrer">
            GitHub
          </a>
          <a href={profileData.linkedin} target="_blank" rel="me noopener noreferrer">
            LinkedIn
          </a>
          <a href={profileData.instagram} target="_blank" rel="me noopener noreferrer">
            Instagram
          </a>
        </div>

        <div className="footer-bottom">
          <span>&copy; 2026 {profileData.name}</span>
          <nav className="footer-links" aria-label="Footer">
            <a href="#projects">Projects</a>
            <a href="#toolkit">Toolkit</a>
            <a href="#about">About</a>
            <a href="#top">Top &uarr;</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
