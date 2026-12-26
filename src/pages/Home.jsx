import { useCallback, useEffect, useRef, useState } from "react";
import { profileData, projectsData } from "../data/portfolioData";
import { useThemeController } from "../hooks/useThemeController";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import HeroSection from "../components/sections/HeroSection";
import ProjectsSection from "../components/sections/ProjectsSection";
import ToolkitSection from "../components/sections/ToolkitSection";
import AboutSection from "../components/sections/AboutSection";
import ProjectModal from "../components/modals/ProjectModal";
import HireModal from "../components/modals/HireModal";
import MobileMenuModal from "../components/modals/MobileMenuModal";
import DocumentModal from "../components/modals/DocumentModal";
import ThemeController from "../components/common/ThemeController";
import ScrollProgress from "../components/common/ScrollProgress";
import Toast from "../components/common/Toast";

function getProjectFromHash() {
  const match = window.location.hash.match(/^#project\/([a-z0-9-]+)$/i);
  if (!match) return null;
  return projectsData.find((p) => p.id === match[1]) || null;
}

export default function Home() {
  const { ui, setUi, colors, resetTheme } = useThemeController();
  const [selectedProject, setSelectedProject] = useState(() => getProjectFromHash());
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [hireOpen, setHireOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const toastTimerRef = useRef(null);
  const baseTitleRef = useRef(document.title);

  useEffect(() => {
    document.documentElement.classList.add("js-motion");
    const onHashChange = () => setSelectedProject(getProjectFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => {
      clearTimeout(toastTimerRef.current);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.title = `${selectedProject.title} — ${profileData.name} (${profileData.alternateName})`;
      const targetHash = `#project/${selectedProject.id}`;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, "", targetHash);
      }
    } else {
      document.title = baseTitleRef.current;
      if (window.location.hash.startsWith("#project/")) {
        window.history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search
        );
      }
    }
  }, [selectedProject]);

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
      const shareUrl = `${window.location.origin}${window.location.pathname}#project/${project.id}`;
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
        onOpenHire={() => setHireOpen(true)}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      <main id="main-content">
        <HeroSection
          onOpenHire={() => setHireOpen(true)}
          onPreviewDoc={setSelectedDoc}
        />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ToolkitSection />
        <AboutSection />
      </main>

      <Footer onOpenHire={() => setHireOpen(true)} onCopyEmail={copyEmail} />

      <DocumentModal
        doc={selectedDoc}
        onSelectDoc={setSelectedDoc}
        onClose={() => setSelectedDoc(null)}
      />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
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
      />

      <ThemeController ui={ui} setUi={setUi} colors={colors} onReset={resetTheme} />
      <Toast message={toastMsg} />
    </div>
  );
}
