import { useRef } from "react";
import { profileData } from "../../data/portfolioData";
import { useDialogController } from "../../hooks/useDialog";

export default function DocumentModal({ doc, onSelectDoc, onClose }) {
  const dialogRef = useRef(null);
  useDialogController(dialogRef, Boolean(doc), onClose);

  return (
    <dialog
      ref={dialogRef}
      id="docDialog"
      className="modal doc-dialog"
      closedby="any"
      aria-labelledby="docDlgTitle"
    >
      {doc && (
        <div className="doc-shell">
          {/* Branded macOS Top Bar matching HireModal */}
          <div className="doc-bar">
            <div className="win-dots" aria-hidden="true">
              <span className="win-dot r" />
              <span className="win-dot y" />
              <span className="win-dot g" />
            </div>
            <span className="win-url doc-win-url">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                <path d="M14 2v6h6" />
              </svg>
              <span>{doc.filename}</span>
            </span>
            <form method="dialog" style={{ justifySelf: "end" }}>
              <button
                type="submit"
                className="dlg-close"
                aria-label="Close document preview"
                autoFocus
              >
                <svg
                  width="13"
                  height="13"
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

          {/* Document Toolbar: Switcher + Actions */}
          <div className="doc-toolbar">
            <div className="doc-toolbar-left">
              <h1 id="docDlgTitle" className="visually-hidden">
                {doc.title} preview
              </h1>
              <div className="doc-seg" role="tablist" aria-label="Switch document">
                {profileData.documents.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={item.id === doc.id}
                    className="doc-seg-btn"
                    onClick={() => onSelectDoc?.(item)}
                  >
                    <span>{item.shortLabel}</span>
                    <small>{item.pages}p</small>
                  </button>
                ))}
              </div>
              <span className="doc-toolbar-meta">
                {doc.pageLabel} &middot; {doc.size}
              </span>
            </div>

            <div className="doc-toolbar-actions">
              <a
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
              >
                Open ↗
              </a>
              <a
                href={doc.href}
                download={doc.filename}
                className="btn btn-amber btn-sm"
              >
                Download
              </a>
            </div>
          </div>

          {/* Embedded PDF Viewer */}
          <div className="doc-frame-wrap">
            <iframe
              key={doc.id}
              src={`${doc.href}#view=FitH&toolbar=1`}
              title={`${doc.title} PDF preview`}
              className="doc-frame"
            />
          </div>

          {/* Helpful Mobile Footer Bar */}
          <div className="doc-foot-bar">
            <span>
              {doc.format} &middot; {doc.pageLabel} &middot; {doc.size}
            </span>
            <a href={doc.href} target="_blank" rel="noopener noreferrer">
              Tap Open for full-screen reader ↗
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}
