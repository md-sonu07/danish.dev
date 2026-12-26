import { useRef } from "react";
import { useDialogController } from "../../hooks/useDialog";
import ProjectMockup from "../common/ProjectMockup";

export default function ProjectModal({ project, onClose, onCopyLink }) {
  const dialogRef = useRef(null);
  useDialogController(dialogRef, Boolean(project), onClose);

  return (
    <dialog
      ref={dialogRef}
      id="projectDialog"
      className="modal"
      closedby="any"
      aria-labelledby="projectDlgTitle"
    >
      {project && (
        <div>
          <div className="dlg-head">
            <h1 id="projectDlgTitle">{project.title}</h1>
            <form method="dialog">
              <button type="submit" className="dlg-close" aria-label="Close" autoFocus>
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

          <div className={`dlg-media p-stage ${project.stage}`}>
            <div className="p-shot">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.imageAlt || `${project.title} screenshot`}
                  width="1200"
                  height="632"
                  decoding="async"
                />
              ) : (
                <ProjectMockup kind={project.mockup} />
              )}
            </div>
          </div>

          <div className="dlg-body">
            <p style={{ fontSize: "0.95rem", color: "var(--text)" }}>{project.summary}</p>
            <ul className="dlg-list">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="p-stack" style={{ margin: 0 }}>
              {project.stack.join(" · ")}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem", paddingTop: "0.2rem" }}>
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-amber btn-sm"
                >
                  Visit live site
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  View source
                </a>
              )}
              {onCopyLink && (
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => onCopyLink(project)}
                >
                  Copy link
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
