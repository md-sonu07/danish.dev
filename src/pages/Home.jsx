import { useCallback, useEffect, useRef, useState } from "react";
import { profileData } from "../data/portfolioData";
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
import ThemeController from "../components/common/ThemeController";
import ScrollProgress from "../components/common/ScrollProgress";
import Toast from "../components/common/Toast";

export default function Home() {
  const { ui, setUi, colors, resetTheme } = useThemeController();
  const [selectedProject, setSelectedProject] = useState(null);
  const [hireOpen, setHireOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const toastTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.add("js-motion");
    return () => clearTimeout(toastTimerRef.current);
  }, []);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(""), 2400);
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
    } catch {
      const area = document.createElement("textarea");
      area.value = profileData.email;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    showToast(`Copied ${profileData.email}`);
  }, [showToast]);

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
        <HeroSection onOpenHire={() => setHireOpen(true)} />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ToolkitSection />
        <AboutSection />
      </main>

      <Footer onOpenHire={() => setHireOpen(true)} onCopyEmail={copyEmail} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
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
