import { MouseEvent, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BrainCircuit, Code2, Container, Globe, Palette, Wrench } from "lucide-react";
import { SKILL_CATEGORIES, SkillCategory } from "../data/skills";
import { FadeIn } from "./FadeIn";

const ICON_MAP: Record<SkillCategory["iconName"], typeof Code2> = {
  code: Code2,
  brain: BrainCircuit,
  globe: Globe,
  container: Container,
  wrench: Wrench,
  palette: Palette,
};

function SkillCard({ category, index }: { category: SkillCategory; index: number }) {
  const Icon = ICON_MAP[category.iconName];
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 8, rotateY: x * 8 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <FadeIn delay={index * 0.06}>
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={shouldReduceMotion ? undefined : tilt}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="group relative h-full min-w-0 [perspective:900px]"
      >
        <div className="glass-card relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7 transition-colors duration-300 group-hover:border-violet-500/45">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br ${category.accent} blur-2xl transition-opacity duration-300 group-hover:opacity-100`}
          />

          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-violet-400 transition-transform duration-300 group-hover:scale-110 group-hover:text-sky-400">
                <Icon className="h-6 w-6" />
              </span>
              <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#D7E2EA]/45">
                0{index + 1}
              </span>
            </div>

            <h3 className="mt-6 font-display text-xl font-bold uppercase tracking-wide text-white">
              {category.title}
            </h3>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#D7E2EA]/60">
              {category.subtitle}
            </p>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2.5">
            {category.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#D7E2EA] transition-colors duration-200 group-hover:border-violet-400/30 group-hover:text-white"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </FadeIn>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="relative overflow-x-clip py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <FadeIn>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">
            02 // CAPABILITIES
          </p>
          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2
              className="font-display font-bold uppercase tracking-tight text-white"
              style={{ fontSize: "clamp(2.25rem, 5vw, 4rem)" }}
            >
              MY TECH <span className="gradient-accent-text">STACK</span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#D7E2EA]/80">
              Core languages, AI frameworks, web technologies, DevOps tooling, and design
              practices applied across academic and real-world projects.
            </p>
          </div>
        </FadeIn>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => (
            <SkillCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
