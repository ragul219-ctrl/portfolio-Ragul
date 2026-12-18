import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { MarqueeSection } from "./components/MarqueeSection";
import { AboutSection } from "./components/AboutSection";
import { SkillsSection } from "./components/SkillsSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { AchievementsSection } from "./components/AchievementsSection";
import { EducationSection } from "./components/EducationSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

export function App() {
  const [cursor, setCursor] = useState({ x: -500, y: -500 });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      setCursor({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [shouldReduceMotion]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#0C0C0C] text-white">
      {/* Desktop Cursor-Following Ambient Glow */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 hidden transition-opacity duration-300 lg:block"
          style={{
            background: `radial-gradient(520px circle at ${cursor.x}px ${cursor.y}px, rgba(139, 92, 246, 0.08), rgba(56, 189, 248, 0.03) 40%, transparent 72%)`,
          }}
        />
      )}

      <Navbar />

      <main>
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <AchievementsSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
