import { useCallback } from "react";
import { NavBar } from "./components/layout/NavBar";
import { HeroSection } from "./sections/HeroSection";
import { RoadmapSection } from "./sections/RoadmapSection";
import { ExperienceSection } from "./sections/ExperienceSection";
import { SkillsSection } from "./sections/SkillsSection";
import { EducationSection } from "./sections/EducationSection";
import { ContactSection } from "./sections/ContactSection";
import { useActiveSection } from "./hooks/useActiveSection";
import "./styles/globals.css";

export default function App() {
  const active   = useActiveSection();
  const scrollTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      <NavBar active={active} onNav={scrollTo} />
      <HeroSection />
      <RoadmapSection />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
    </div>
  );
}
