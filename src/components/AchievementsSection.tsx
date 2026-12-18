import { motion, useReducedMotion } from "framer-motion";
import { Award, Cpu, Layers, Trophy, Users } from "lucide-react";
import { FadeIn } from "./FadeIn";

const HIGHLIGHT_PILLARS = [
  { label: "Hackathon Participation", icon: Cpu },
  { label: "Technical Innovation", icon: Award },
  { label: "Team Leadership", icon: Users },
  { label: "Project Development Experience", icon: Layers },
];

export function AchievementsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="achievements" className="relative overflow-hidden py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-violet-600/15 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <FadeIn>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-violet-400">
            05 // RECOGNITION
          </p>
          <h2
            className="mt-3 font-display font-bold uppercase tracking-tight text-white"
            style={{ fontSize: "clamp(2.25rem, 5vw, 4rem)" }}
          >
            <span className="gradient-accent-text">ACHIEVEMENTS</span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="glass-card relative mt-9 overflow-hidden rounded-3xl border border-violet-500/30 p-7 shadow-[0_24px_80px_rgba(91,33,182,0.22)] sm:p-9">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              {/* Trophy Visual */}
              <div className="flex items-center justify-center lg:col-span-4">
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                  className="relative flex h-52 w-52 items-center justify-center rounded-full border border-violet-400/35 bg-gradient-to-br from-violet-600/25 via-[#141422] to-blue-600/20 shadow-[0_0_60px_rgba(139,92,246,0.35)]"
                >
                  <div className="absolute inset-3 rounded-full border border-dashed border-sky-400/35" />
                  <div className="flex flex-col items-center text-center">
                    <Trophy className="h-20 w-20 text-amber-300 drop-shadow-[0_0_24px_rgba(252,211,77,0.45)]" />
                    <span className="mt-2 font-display text-xs font-bold uppercase tracking-[0.2em] text-amber-200">
                      FIRST PLACE
                    </span>
                  </div>
                </motion.div>
              </div>

              {/* Achievement Details */}
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-1 font-display text-xs font-bold uppercase tracking-[0.18em] text-white">
                    FIRST PLACE
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#D7E2EA]">
                    State-Level Startup Competition
                  </span>
                  <span className="rounded-full border border-sky-400/35 bg-sky-500/10 px-4 py-1 font-display text-xs font-bold uppercase tracking-wider text-sky-300">
                    Prize: ₹20,000
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
                  STARTUP SPARK GRAND CHALLENGE 2025
                </h3>

                <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-sm text-[#D7E2EA]">
                  <p>
                    <span className="font-semibold text-white">Project:</span> AI-Based
                    Rehabilitation Exercise Cycle
                  </p>
                  <p>
                    <span className="font-semibold text-white">Role:</span> Team Leader
                  </p>
                </div>

                <p className="mt-5 text-base leading-relaxed text-[#D7E2EA]">
                  Recognized for developing an innovative AI-based rehabilitation solution focused
                  on addressing real-world healthcare accessibility challenges.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHT_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <FadeIn key={item.label} delay={0.08 * idx}>
                <div className="glass-card flex items-center gap-3.5 rounded-2xl p-5 transition-colors duration-300 hover:border-violet-500/40">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-sky-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-sm font-semibold uppercase tracking-wide text-white">
                    {item.label}
                  </span>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
