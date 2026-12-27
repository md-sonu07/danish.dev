import { useEffect, useMemo, useState } from "react";
import { projectCategories, projectsData } from "../data/portfolioData";
import ProjectCard from "../components/common/ProjectCard";

export default function AllProjects({
  initialCategory = "All",
  onBack,
  onSelectProject,
}) {
  const [activeCat, setActiveCat] = useState(initialCategory || "All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    setActiveCat(initialCategory || "All");
  }, [initialCategory]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const liveCount = useMemo(
    () => projectsData.filter((p) => Boolean(p.demoUrl)).length,
    []
  );

  const countsByCat = useMemo(() => {
    const map = { All: projectsData.length };
    projectCategories.forEach((c) => {
      map[c.id] = projectsData.filter((p) => p.category === c.id).length;
    });
    return map;
  }, []);

  const normalizedQuery = query.trim().toLowerCase();

  const matchesQuery = (project) => {
    if (!normalizedQuery) return true;
    const haystack = [
      project.title,
      project.category,
      project.summary,
      ...(project.stack || []),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  };

  const filteredList = useMemo(
    () =>
      projectsData.filter(
        (p) => (activeCat === "All" || p.category === activeCat) && matchesQuery(p)
      ),
    [activeCat, normalizedQuery]
  );

  const handleSelectCat = (cat) => {
    setActiveCat(cat);
    const nextPath =
      cat === "All" ? "/projects/all" : `/projects/all/${encodeURIComponent(cat)}`;
    window.history.replaceState(null, "", nextPath);
  };

  const showGrouped = activeCat === "All" && !normalizedQuery;

  return (
    <section className="all-projects-page">
      <div className="container">
        <div className="all-projects-topbar">
          <button type="button" className="all-back-btn" onClick={onBack}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            <span>Back to portfolio</span>
          </button>

          <div className="all-projects-stats" aria-label="Archive summary">
            <span>{projectsData.length} Projects</span>
            <span>·</span>
            <span>{liveCount} Live</span>
            <span>·</span>
            <span>{projectCategories.length} Categories</span>
          </div>
        </div>

        <header className="all-projects-hero">
          <p className="eyebrow">Archive / Complete Collection</p>
          <h1 className="section-title">
            All <span className="ital">projects.</span>
          </h1>
          <p className="all-projects-lead">
            Every shipped build organized by category — CRMS TECH company products,
            client websites, full-stack web apps, AI/developer tools, and early practice work.
          </p>
        </header>

        <div className="all-projects-controls">
          <div className="filters" role="group" aria-label="Filter projects by category">
            <button
              type="button"
              className="filter-btn"
              aria-pressed={activeCat === "All"}
              onClick={() => handleSelectCat("All")}
            >
              All ({countsByCat.All})
            </button>
            {projectCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="filter-btn"
                aria-pressed={activeCat === cat.id}
                onClick={() => handleSelectCat(cat.id)}
              >
                {cat.id} ({countsByCat[cat.id] || 0})
              </button>
            ))}
          </div>

          <label className="all-search-wrap">
            <span className="visually-hidden">Search projects</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or stack..."
              className="all-search-input"
            />
          </label>
        </div>

        {showGrouped ? (
          <div className="all-groups">
            {projectCategories.map((cat) => {
              const items = projectsData.filter((p) => p.category === cat.id);
              if (!items.length) return null;
              return (
                <div className="all-group" key={cat.id} id={`cat-${cat.id.toLowerCase().replace(/\s+/g, "-")}`}>
                  <div className="all-group-head">
                    <div>
                      <p className="eyebrow">
                        {cat.num} / {cat.id} ({items.length})
                      </p>
                      <h2 className="all-group-title">{cat.label}</h2>
                    </div>
                    <p className="all-group-desc">{cat.description}</p>
                  </div>

                  <div className="projects-grid">
                    {items.map((project) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        onSelectProject={onSelectProject}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : filteredList.length > 0 ? (
          <div className="projects-grid">
            {filteredList.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelectProject={onSelectProject}
                showCategory={activeCat === "All"}
              />
            ))}
          </div>
        ) : (
          <div className="all-empty">
            <p>No projects matched &ldquo;{query}&rdquo;.</p>
            <button
              type="button"
              className="more-btn"
              onClick={() => {
                handleSelectCat("All");
                setQuery("");
              }}
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
