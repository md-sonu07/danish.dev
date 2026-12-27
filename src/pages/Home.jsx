import { useCallback, useEffect, useRef, useState } from "react";
import { profileData, projectsData } from "../data/portfolioData";
import { useThemeController } from "../hooks/useThemeController";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import HeroSection from "../components/sections/HeroSection";
import ProjectsSection from "../components/sections/ProjectsSection";
import ToolkitSection from "../components/sections/ToolkitSection";
import AboutSection from "../components/sections/AboutSection";
import AllProjects from "./AllProjects";
import ProjectModal from "../components/modals/ProjectModal";
import HireModal from "../components/modals/HireModal";
import MobileMenuModal from "../components/modals/MobileMenuModal";
import DocumentModal from "../components/modals/DocumentModal";
import ThemeController from "../components/common/ThemeController";
import ScrollProgress from "../components/common/ScrollProgress";
import Toast from "../components/common/Toast";

function getProjectFromLocation() {
  const pathMatch = window.location.pathname.match(/^\/project\/([a-z0-9-]+)\/?$/i);
  const hashMatch = window.location.hash.match(/^#project\/([a-z0-9-]+)$/i);
  const id = pathMatch?.[1] || hashMatch?.[1];
  if (!id) return null;
  return projectsData.find((p) => p.id === id) || null;
}

function getAllProjectsStateFromLocation() {
  if (
    /^\/projects\/all/i.test(window.location.pathname) &&
    /^#(resume|projects|toolkit|about|contact|top)$/i.test(window.location.hash)
  ) {
    return { open: false, category: "All" };
  }
  const pathMatch = window.location.pathname.match(/^\/projects\/all(?:\/([^/]+))?\/?$/i);
  const hashMatch = window.location.hash.match(/^#projects\/all(?:\/([^#]+))?$/i);
  const match = pathMatch || hashMatch;
  if (!match) return { open: false, category: "All" };
  return {
    open: true,
    category: match[1] ? decodeURIComponent(match[1]) : "All",
  };
}

function buildAllProjectsPath(category) {
  return category && category !== "All"
    ? `/projects/all/${encodeURIComponent(category)}`
    : "/projects/all";
}

export default function Home() {
  const { ui, setUi, colors, resetTheme } = useThemeController();
  const [selectedProject, setSelectedProject] = useState(() => getProjectFromLocation());
  const [allProjectsState, setAllProjectsState] = useState(() =>
    getAllProjectsStateFromLocation()
  );
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [hireOpen, setHireOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const toastTimerRef = useRef(null);
  const baseTitleRef = useRef(document.title);
  const previousPathRef = useRef(
    getAllProjectsStateFromLocation().open
      ? buildAllProjectsPath(getAllProjectsStateFromLocation().category)
      : "/"
  );

  // Normalize legacy hash URLs (#projects/all, #project/<id>) to clean paths once on mount
  useEffect(() => {
    document.documentElement.classList.add("js-motion");

    if (window.location.hash.startsWith("#projects/all")) {
      const state = getAllProjectsStateFromLocation();
      window.history.replaceState(null, "", buildAllProjectsPath(state.category));
    } else if (window.location.hash.startsWith("#project/")) {
      const proj = getProjectFromLocation();
      if (proj) {
        window.history.replaceState(null, "", `/project/${proj.id}`);
      }
    } else if (
      /^\/projects\/all/i.test(window.location.pathname) &&
      /^#(resume|projects|toolkit|about|contact|top)$/i.test(window.location.hash)
    ) {
      const sectionHash = window.location.hash;
      previousPathRef.current = "/";
      window.history.replaceState(null, "", sectionHash === "#top" ? "/" : `/${sectionHash}`);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const target = sectionHash !== "#top" ? document.querySelector(sectionHash) : null;
          if (target) target.scrollIntoView({ behavior: "smooth" });
          else window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });
    }

    const syncFromLocation = () => {
      const proj = getProjectFromLocation();
      if (proj) {
        setSelectedProject(proj);
        return;
      }
      setSelectedProject(null);
      setAllProjectsState(getAllProjectsStateFromLocation());
    };

    window.addEventListener("popstate", syncFromLocation);
    window.addEventListener("hashchange", syncFromLocation);
    return () => {
      clearTimeout(toastTimerRef.current);
      window.removeEventListener("popstate", syncFromLocation);
      window.removeEventListener("hashchange", syncFromLocation);
    };
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.title = `${selectedProject.title} — ${profileData.name} (${profileData.alternateName})`;
    } else if (allProjectsState.open) {
      document.title = `All Projects — ${profileData.name} (${profileData.alternateName})`;
    } else {
      document.title = baseTitleRef.current;
    }
  }, [selectedProject, allProjectsState]);

  const openProjectModal = useCallback((project) => {
    previousPathRef.current = window.location.pathname + window.location.search;
    setSelectedProject(project);
    window.history.pushState(null, "", `/project/${project.id}`);
  }, []);

  const closeProjectModal = useCallback(() => {
    setSelectedProject(null);
    const fallback = allProjectsState.open
      ? buildAllProjectsPath(allProjectsState.category)
      : "/";
    const restorePath =
      previousPathRef.current && !previousPathRef.current.startsWith("/project/")
        ? previousPathRef.current
        : fallback;
    window.history.replaceState(null, "", restorePath);
  }, [allProjectsState]);

  const openAllProjects = useCallback((category = "All") => {
    const nextCat = category || "All";
    const targetPath = buildAllProjectsPath(nextCat);
    previousPathRef.current = targetPath;
    setSelectedProject(null);
    setAllProjectsState({ open: true, category: nextCat });
    window.history.pushState(null, "", targetPath);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const closeAllProjects = useCallback(() => {
    previousPathRef.current = "/";
    setAllProjectsState({ open: false, category: "All" });
    window.history.pushState(null, "", "/");
    requestAnimationFrame(() => {
      const el = document.getElementById("projects");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    });
  }, []);

  const navigateHomeFromArchive = useCallback(
    (href) => {
      if (!allProjectsState.open) return;
      previousPathRef.current = "/";
      setAllProjectsState({ open: false, category: "All" });
      window.history.pushState(null, "", href && href !== "#top" ? `/${href}` : "/");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const target = href && href !== "#top" ? document.querySelector(href) : null;
          if (target) target.scrollIntoView({ behavior: "smooth" });
          else window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });
    },
    [allProjectsState.open]
  );

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(""), 2400);
  }, []);

  const copyText = useCallback(
    async (value, label) => {
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const area = document.createElement("textarea");
        area.value = value;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        area.remove();
      }
      showToast(label);
    },
    [showToast]
  );

  const copyEmail = useCallback(() => {
    copyText(profileData.email, `Copied ${profileData.email}`);
  }, [copyText]);

  const copyProjectLink = useCallback(
    (project) => {
      const shareUrl = `${window.location.origin}/project/${project.id}`;
      copyText(shareUrl, `Copied link to ${project.title}`);
    },
    [copyText]
  );

  return (
    <div id="top">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>
      <div className="matte-grain" aria-hidden="true" />
      <ScrollProgress />

      <Navbar
        forceSolid={allProjectsState.open}
        onOpenHire={() => setHireOpen(true)}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onNavigateHome={navigateHomeFromArchive}
      />

      <main id="main-content">
        {allProjectsState.open ? (
          <AllProjects
            key={allProjectsState.category}
            initialCategory={allProjectsState.category}
            onBack={closeAllProjects}
            onSelectProject={openProjectModal}
          />
        ) : (
          <>
            <HeroSection
              onOpenHire={() => setHireOpen(true)}
              onPreviewDoc={setSelectedDoc}
            />
            <ProjectsSection
              onSelectProject={openProjectModal}
              onViewAll={openAllProjects}
            />
            <ToolkitSection />
            <AboutSection />
          </>
        )}
      </main>

      <Footer
        onOpenHire={() => setHireOpen(true)}
        onCopyEmail={copyEmail}
        isArchiveOpen={allProjectsState.open}
        onNavigateHome={navigateHomeFromArchive}
      />

      <DocumentModal
        doc={selectedDoc}
        onSelectDoc={setSelectedDoc}
        onClose={() => setSelectedDoc(null)}
      />
      <ProjectModal
        project={selectedProject}
        onClose={closeProjectModal}
        onCopyLink={copyProjectLink}
      />
      <HireModal
        isOpen={hireOpen}
        onClose={() => setHireOpen(false)}
        onCopyEmail={copyEmail}
      />
      <MobileMenuModal
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenHire={() => setHireOpen(true)}
        isArchiveOpen={allProjectsState.open}
        onNavigateHome={navigateHomeFromArchive}
      />

      <ThemeController ui={ui} setUi={setUi} colors={colors} onReset={resetTheme} />
      <Toast message={toastMsg} />
    </div>
  );
}
