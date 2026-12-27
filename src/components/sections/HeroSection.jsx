import { profileData } from "../../data/portfolioData";
import { useTypingEffect } from "../../hooks/useTypingEffect";
import ResumeSection from "./ResumeSection";
import RibbonIcon from "../common/RibbonIcon";

export default function HeroSection({ onOpenHire, onPreviewDoc }) {
  const typedText = useTypingEffect(profileData.typingPhrases);

  return (
    <div>
      <section className="matte-navy hero-top" aria-label="Introduction">
        <div className="container hero-content">
          <span className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            {profileData.availability}
          </span>

          <h1 className="hero-title">
            Hi, I&rsquo;m {profileData.alternateName}.
            <span className="hero-aka">
              also known as <strong>Danish</strong>.
            </span>
            <span className="ital">
              <span>{typedText}</span>
              <span className="typed-caret" aria-hidden="true" />
            </span>
          </h1>

          <p className="hero-sub">
            <strong>Software Engineer</strong> &amp; Full-Stack Developer building clean, fast web apps with{" "}
            <strong>React</strong>, <strong>Next.js</strong>,{" "}
            <strong>Node.js</strong>, <strong>MongoDB</strong> &amp; Django.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-white">
              <span>View projects</span>
              <svg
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
            </a>
            <button type="button" className="btn btn-ghost-navy" onClick={onOpenHire}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <span>Contact me</span>
            </button>
          </div>

          <p className="hero-quick-meta">
            <a href={profileData.github} target="_blank" rel="me noopener noreferrer">
              GitHub
            </a>
            <span className="hero-meta-sep" aria-hidden="true">
              &middot;
            </span>
            <a href={profileData.linkedin} target="_blank" rel="me noopener noreferrer">
              LinkedIn
            </a>
            <span className="hero-meta-sep" aria-hidden="true">
              &middot;
            </span>
            <span>{profileData.location}</span>
          </p>
        </div>
      </section>

      {/* Full-width Resume & CV Section (replaces boxed preview window) */}
      <ResumeSection onPreviewDoc={onPreviewDoc} />

      {/* 4-Column Quiet Proof Strip */}
      <div className="container proof-strip">
        <div className="proof-grid">
          {profileData.proofItems.map((item) => (
            <div className="proof-item" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Wavy Sinusoidal Matte Navy Tech Ribbon */}
      <div className="ribbon" aria-hidden="true">
        <div className="ribbon-track">
          {[...profileData.ribbonItems, ...profileData.ribbonItems].map((item, idx) => (
            <span key={`${item}-${idx}`} className="ribbon-item">
              <span className="ribbon-label">
                <RibbonIcon name={item} />
                <span>{item}</span>
              </span>
              <span className="ribbon-dot">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
