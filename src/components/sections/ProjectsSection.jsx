import { useMemo, useState } from "react";
import { projectsData } from "../../data/portfolioData";
import { useReveal } from "../../hooks/useReveal";
import ProjectMockup from "../common/ProjectMockup";

const INITIAL_COUNT = 3;

export default function ProjectsSection({ onSelectProject }) {
  const categories = useMemo(
    () => ["All", ...new Set(projectsData.map((p) => p.category))],
    []
  );
  const [activeCat, setActiveCat] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [headRef, headClass] = useReveal();

  const filtered = useMemo(
    () => (activeCat === "All" ? projectsData : projectsData.filter((p) => p.category === activeCat)),
    [activeCat]
  );

  const visible = showAll ? filtered : filtered.slice(0, INITIAL_COUNT);
  const remaining = filtered.length - visible.length;

  return (
    <section id="projects" className="section">
      <div className="container">
        <div ref={headRef} className={`section-head ${headClass}`}>
          <div>
            <p className="eyebrow">01 / Selected Work</p>
            <h2 className="section-title">
              Featured <span className="ital">projects.</span>
            </h2>
          </div>

          <div className="filters" role="group" aria-label="Filter projects">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className="filter-btn"
                aria-pressed={cat === activeCat}
                onClick={() => {
                  setActiveCat(cat);
                  setShowAll(false);
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visible.map((project) => (
            <article className="p-card" key={project.id}>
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
                    {project.demoUrl ? "● Live" : project.category}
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
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-link muted"
                    >
                      GitHub
                    </a>
                  </div>
                  <a
                    href={`#project/${project.id}`}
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
          ))}
        </div>

        {filtered.length > INITIAL_COUNT && (
          <div className="more-wrap">
            <button
              type="button"
              className="more-btn"
              aria-expanded={showAll}
              onClick={() => setShowAll((prev) => !prev)}
            >
              <span>{showAll ? "Show less" : `See more projects (+${remaining})`}</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
