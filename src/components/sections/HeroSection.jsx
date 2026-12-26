import { profileData } from "../../data/portfolioData";
import { useTypingEffect } from "../../hooks/useTypingEffect";

export default function HeroSection({ onOpenHire }) {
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

      {/* Overlapping Matte Preview Window */}
      <div className="container hero-win-slot">
        <div className="hero-win">
          <div className="hero-win-inner">
            <div className="win-bar">
              <div className="win-dots" aria-hidden="true">
                <span className="win-dot r" />
                <span className="win-dot y" />
                <span className="win-dot g" />
              </div>
              <span className="win-url">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
                <span>danishdev.in</span>
              </span>
              <span aria-hidden="true" />
            </div>

            <div className="hero-win-body">
              <aside className="hw-side" aria-label="Developer summary">
                <div>
                  <div className="hw-profile">
                    <div className="hw-avatar">
                      <img
                        src={profileData.avatar}
                        alt={`${profileData.name} (${profileData.alternateName}) portrait`}
                        width="46"
                        height="46"
                        fetchPriority="high"
                      />
                    </div>
                    <div>
                      <p className="hw-name">{profileData.name}</p>
                      <p className="hw-role">{profileData.alternateName}</p>
                    </div>
                  </div>
                  <div className="hw-meta" style={{ marginTop: "0.9rem" }}>
                    <div className="hw-meta-row">
                      <span>Stack</span>
                      <strong>{profileData.primaryStack}</strong>
                    </div>
                    <div className="hw-meta-row">
                      <span>Degree</span>
                      <strong>{profileData.degree}</strong>
                    </div>
                    <div className="hw-meta-row">
                      <span>Base</span>
                      <strong>{profileData.shortLocation}</strong>
                    </div>
                  </div>
                </div>
                <span className="hw-status">
                  <i />
                  {profileData.heroStatus}
                </span>
              </aside>

              <div className="hw-main">
                <div className="hw-main-head">
                  <h2>How I build &amp; ship</h2>
                  <span>End-to-end engineering</span>
                </div>
                <div className="hw-pillars">
                  {profileData.pillars.map((pillar) => (
                    <div className="hw-pillar" key={pillar.num}>
                      <span className="hw-pillar-num">{pillar.num}</span>
                      <strong>{pillar.title}</strong>
                      <p>{pillar.description}</p>
                    </div>
                  ))}
                </div>
                <div className="hw-strip">
                  <span>
                    <strong>Multiple builds shipped:</strong> client, freelance &amp; personal apps
                  </span>
                  <span>Araria, Bihar &middot; IST</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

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
            <span key={`${item}-${idx}`} style={{ display: "inline-flex", alignItems: "center", gap: "1.65rem" }}>
              <span>{item}</span>
              <span className="ribbon-dot">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
