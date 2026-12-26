import ProjectMockup from "./ProjectMockup";

export default function ProjectCard({ project, onSelectProject, showCategory = false }) {
  return (
    <article className="p-card">
      <div className={`p-stage ${project.stage}`}>
        <div className="p-shot">
          {project.image ? (
            <img
              src={project.image}
              alt={project.imageAlt || `${project.title} screenshot`}
              width="1200"
              height="632"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <ProjectMockup kind={project.mockup} />
          )}
        </div>
      </div>

      <div className="p-body">
        <div className="p-top">
          <h3 className="p-title">{project.title}</h3>
          <span className={project.demoUrl ? "p-status is-live" : "p-status"}>
            {showCategory
              ? project.category
              : project.demoUrl
                ? `● Live · ${project.category}`
                : project.category}
          </span>
        </div>
        <p className="p-desc">{project.summary}</p>
        <p className="p-stack">{project.stack.join(" · ")}</p>

        <div className="p-foot">
          <div className="p-links">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-link"
              >
                Live site ↗
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-link muted"
              >
                GitHub
              </a>
            )}
          </div>
          <a
            href={`/project/${project.id}`}
            className="p-link muted"
            onClick={(e) => {
              e.preventDefault();
              onSelectProject(project);
            }}
          >
            Details
          </a>
        </div>
      </div>
    </article>
  );
}
