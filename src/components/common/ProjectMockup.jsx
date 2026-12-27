export default function ProjectMockup({ kind }) {
  if (kind === "kyro") {
    return (
      <div className="pm-dark" aria-hidden="true">
        <div className="pm-bar">
          <span className="pm-dot red" />
          <span className="pm-dot amber" />
          <span className="pm-dot green" />
          <span className="pm-bar-title">kyro · desktop agent</span>
        </div>
        <div className="pm-kyro-body">
          <div className="pm-kyro-orb">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="pm-kyro-lines">
            <div className="pm-pill ok">● Voice Active</div>
            <p className="pm-mono">Plan → Browser → Memory</p>
            <small>Electron · FastAPI · Playwright</small>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "bugscope") {
    return (
      <div className="pm-dark" aria-hidden="true">
        <div className="pm-bar">
          <span className="pm-dot red" />
          <span className="pm-dot amber" />
          <span className="pm-dot green" />
          <span className="pm-bar-title">bugscope · sdk</span>
        </div>
        <div className="pm-code">
          <div className="pm-steps">
            <span>CAPTURE</span>
            <span>→</span>
            <span>INSPECT</span>
            <span>→</span>
            <span className="hi">COPY</span>
          </div>
          <div className="pm-err-box">
            <strong>TypeError: Cannot read &apos;id&apos;</strong>
            <span>at ProjectCard.jsx:24 · React 19</span>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "clix-cli") {
    return (
      <div className="pm-dark" aria-hidden="true">
        <div className="pm-bar">
          <span className="pm-dot red" />
          <span className="pm-dot amber" />
          <span className="pm-dot green" />
          <span className="pm-bar-title">terminal — clix-cli</span>
        </div>
        <div className="pm-term">
          <div>
            <span className="pm-prompt">$</span> npx clix init api
          </div>
          <div className="pm-dim">✓ Created routes/ &amp; controllers/</div>
          <div className="pm-dim">✓ Added models/ &amp; middleware/</div>
          <div className="pm-ok">Ready in 1.2s — zero boilerplate.</div>
        </div>
      </div>
    );
  }

  if (kind === "fileview") {
    return (
      <div className="pm-light" aria-hidden="true">
        <div className="pm-win-head">
          <strong>FileView</strong>
          <span>Chrome Ext.</span>
        </div>
        <div className="pm-file-grid">
          <div className="pm-tile">
            <span className="pm-ico">📁</span>
            <small>Projects</small>
          </div>
          <div className="pm-tile">
            <span className="pm-ico">📁</span>
            <small>Assets</small>
          </div>
          <div className="pm-tile">
            <span className="pm-ico">📄</span>
            <small>index.html</small>
          </div>
          <div className="pm-tile">
            <span className="pm-ico">⚙️</span>
            <small>vite.config</small>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "airspace") {
    return (
      <div className="pm-space" aria-hidden="true">
        <div className="pm-float a">
          <small>Video</small>
          <span />
        </div>
        <div className="pm-float b">
          <small>Workspace</small>
          <span />
        </div>
        <div className="pm-float c">
          <small>Music</small>
          <span />
        </div>
        <div className="pm-space-label">Mixed-Reality · Hand Gestures</div>
      </div>
    );
  }

  if (kind === "c-calc") {
    return (
      <div className="pm-dark" aria-hidden="true">
        <div className="pm-bar">
          <span className="pm-dot red" />
          <span className="pm-dot amber" />
          <span className="pm-dot green" />
          <span className="pm-bar-title">./calculator — C CLI</span>
        </div>
        <div className="pm-term">
          <div className="pm-dim">[1] Arithmetic  [2] Sci  [3] History</div>
          <div>
            <span className="pm-prompt">&gt;</span> sin(30°) + sqrt(16)
          </div>
          <div className="pm-ok">= 4.5000 (saved to history)</div>
        </div>
      </div>
    );
  }

  if (kind === "makhanaweb") {
    return (
      <div className="pm-light pm-makhana" aria-hidden="true">
        <div>
          <span className="pm-badge">Laravel · Inertia · React</span>
          <h4>
            MakhanaWeb
            <br />
            Storefront
          </h4>
          <p>Type-safe e-commerce with Vite &amp; Tailwind v4</p>
        </div>
        <div className="pm-makhana-cards">
          <span>Roasted</span>
          <span>Peri-Peri</span>
          <span>Classic</span>
        </div>
      </div>
    );
  }

  if (kind === "skoolnet") {
    return (
      <div className="p-mock" aria-hidden="true">
        <div className="p-mock-row">
          <div className="p-mock-kpi">
            <strong>1,240</strong>
            <small>Students</small>
          </div>
          <div className="p-mock-kpi">
            <strong>48</strong>
            <small>Campaigns</small>
          </div>
          <div className="p-mock-kpi">
            <strong>94%</strong>
            <small>Active</small>
          </div>
        </div>
        <div className="p-mock-bars">
          <span style={{ height: "40%" }} />
          <span style={{ height: "68%" }} />
          <span style={{ height: "54%" }} />
          <span style={{ height: "88%" }} />
          <span style={{ height: "72%" }} />
          <span style={{ height: "94%" }} />
        </div>
      </div>
    );
  }

  return (
    <div className="p-mock-store" aria-hidden="true">
      <div>
        <h4>
          Traditional
          <br />
          Thekua &amp; Achar
        </h4>
        <p>Leaflet store locator &amp; online ordering</p>
      </div>
      <div className="p-mock-map">
        <div className="p-pin" />
      </div>
    </div>
  );
}
