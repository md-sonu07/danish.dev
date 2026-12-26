import { useMemo, useState } from "react";
import { projectCategories, projectsData } from "../../data/portfolioData";
import { useReveal } from "../../hooks/useReveal";
import ProjectCard from "../common/ProjectCard";

const INITIAL_COUNT = 6;

export default function ProjectsSection({ onSelectProject, onViewAll }) {
  const categories = useMemo(
    () => ["All", ...projectCategories.map((c) => c.id)],
    []
  );
  const [activeCat, setActiveCat] = useState("All");
  const [headRef, headClass] = useReveal();

  const filtered = useMemo(() => {
    if (activeCat === "All") {
      const featured = projectsData.filter((p) => p.featured);
      return featured.length >= INITIAL_COUNT ? featured : projectsData;
    }
    return projectsData.filter((p) => p.category === activeCat);
  }, [activeCat]);

  const visible = filtered.slice(0, INITIAL_COUNT);
  const totalCount = projectsData.length;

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
                onClick={() => setActiveCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visible.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>

        <div className="more-wrap">
          <a
            href={activeCat === "All" ? "/projects/all" : `/projects/all/${encodeURIComponent(activeCat)}`}
            className="more-btn"
            onClick={(e) => {
              e.preventDefault();
              onViewAll(activeCat);
            }}
          >
            <span>
              {activeCat === "All"
                ? `View all projects (${totalCount})`
                : `View all ${activeCat} projects`}
            </span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
