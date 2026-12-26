import { useState } from "react";
import { profileData } from "../../data/portfolioData";
import { useReveal } from "../../hooks/useReveal";

export default function ResumeSection({ onPreviewDoc }) {
  const [activeDocId, setActiveDocId] = useState("resume");
  const [headRef, headClass] = useReveal();
  const [bodyRef, bodyClass] = useReveal();

  const activeDoc =
    profileData.documents.find((d) => d.id === activeDocId) ||
    profileData.documents[0];

  return (
    <section id="resume" className="resume-band">
      <div className="container">
        <div ref={headRef} className={`resume-head ${headClass}`}>
          <div>
            <p className="eyebrow">Resume &amp; CV</p>
            <h2 className="section-title">
              Ready to <span className="ital">download.</span>
            </h2>
          </div>

          <div className="res-seg" role="tablist" aria-label="Choose document">
            {profileData.documents.map((doc) => (
              <button
                key={doc.id}
                type="button"
                role="tab"
                aria-selected={doc.id === activeDoc.id}
                className="res-seg-btn"
                onClick={() => setActiveDocId(doc.id)}
              >
                <span>{doc.shortLabel}</span>
                <small>{doc.pages}p</small>
              </button>
            ))}
          </div>
        </div>

        <div ref={bodyRef} className={`resume-layout ${bodyClass}`} role="tabpanel">
          <div className="res-top-pair">
            <button
              type="button"
              className={`res-paper-wrap ${activeDoc.pages > 1 ? "is-stack" : ""}`}
              onClick={() => onPreviewDoc?.(activeDoc)}
              aria-label={`Preview ${activeDoc.title}`}
            >
              {activeDoc.pages > 1 && (
                <>
                  <span className="res-paper-ghost g2" aria-hidden="true" />
                  <span className="res-paper-ghost g1" aria-hidden="true" />
                </>
              )}
              <span className="res-paper" aria-hidden="true">
                <span className="res-paper-head">
                  <span className="res-paper-name">MD SONU</span>
                  <span className="res-paper-sub">
                    {activeDoc.id === "resume"
                      ? "Software Engineer · Full-Stack"
                      : "Curriculum Vitae · Complete"}
                  </span>
                </span>
                <span className="res-paper-rule" />
                <span className="res-paper-block">
                  <i className="w-36 accent" />
                  <i className="w-92" />
                  <i className="w-80" />
                </span>
                <span className="res-paper-block">
                  <i className="w-40 accent" />
                  <i className="w-95" />
                  <i className="w-88" />
                  <i className="w-64" />
                </span>
                <span className="res-paper-block">
                  <i className="w-44 accent" />
                  <i className="w-86" />
                  <i className="w-74" />
                </span>
                <span className="res-paper-block">
                  <i className="w-32 accent" />
                  <i className="w-78" />
                  <i className="w-56" />
                </span>
                <span className="res-paper-foot">
                  <span>
                    {activeDoc.pageLabel} &middot; {activeDoc.size}
                  </span>
                  <span>Click to preview ↗</span>
                </span>
              </span>
            </button>

            <div className="res-text">
              <div className="res-title-row">
                <span className="res-meta-pill">
                  {activeDoc.format} &middot; {activeDoc.pageLabel} &middot; {activeDoc.size}
                </span>
                <h3>
                  {activeDoc.title}{" "}
                  <span className="ital">{activeDoc.subtitle}</span>
                </h3>
              </div>

              <p className="res-summary">{activeDoc.summary}</p>

              <ul className="res-highlights">
                {activeDoc.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="res-actions-wrap">
            <div className="res-actions">
              <a
                href={activeDoc.href}
                download={activeDoc.filename}
                className="btn btn-amber"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3v12m0 0-4-4m4 4 4-4M4 19h16" />
                </svg>
                <span>Download {activeDoc.shortLabel}</span>
              </a>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => onPreviewDoc?.(activeDoc)}
              >
                Preview inline
              </button>
              <a
                href={activeDoc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="res-open-link"
              >
                Open in new tab ↗
              </a>
            </div>

            <p className="res-file-note">
              File: <code>{activeDoc.filename}</code>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
