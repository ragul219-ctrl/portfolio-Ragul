import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "./FadeIn";

const VERIFIED_STATS = [
  { value: "7.64", label: "B.Tech CGPA (Third Year)" },
  { value: "05", label: "Featured Projects Built" },
  { value: "02", label: "Industry Internships" },
  { value: "1st", label: "Startup Spark Grand Challenge 2025" },
];

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="relative overflow-hidden py-14 sm:py-20">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-purple-600/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <FadeIn>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-violet-400">
            01 // WHO I AM
          </p>
          <h2
            className="mt-3 font-display font-bold uppercase tracking-tight text-white"
            style={{ fontSize: "clamp(2.25rem, 5vw, 4rem)" }}
          >
            ABOUT <span className="gradient-accent-text">ME</span>
          </h2>
        </FadeIn>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
          {/* Narrative */}
          <div className="space-y-5 text-base leading-relaxed text-[#D7E2EA] sm:text-lg lg:col-span-7">
            <FadeIn delay={0.05}>
              <p>
                I am a third-year Artificial Intelligence and Data Science student at{" "}
                <span className="font-semibold text-white">
                  Rajalakshmi Engineering College
                </span>
                , passionate about developing intelligent applications and solving real-world
                challenges through technology.
              </p>
            </FadeIn>

            <FadeIn delay={0.12}>
              <p>
                I enjoy exploring Artificial Intelligence, Machine Learning, Generative AI, Data
                Analytics, and emerging technologies.
              </p>
            </FadeIn>

            <FadeIn delay={0.18}>
              <p>
                My journey includes developing AI-powered projects, participating in innovation
                challenges, leading project teams, and gaining practical experience through
                internships.
              </p>
            </FadeIn>

            <FadeIn delay={0.24}>
              <p>
                I believe in learning by building, experimenting with new ideas, and continuously
                improving my technical skills.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="font-medium text-white">
                My ambition is to become an AI Engineer and contribute to impactful technology
                solutions.
              </p>
            </FadeIn>
          </div>

          {/* 4 Floating 3D-Inspired Decorative Objects */}
          <div className="relative grid grid-cols-2 gap-4 lg:col-span-5">
            {/* Object 1: AI Brain */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
              className="glass-card flex flex-col items-center justify-center rounded-3xl p-6 text-center shadow-[0_18px_50px_rgba(139,92,246,0.16)]"
            >
              <svg viewBox="0 0 80 80" className="h-16 w-16" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="brainGrad" x1="0" y1="0" x2="80" y2="80">
                    <stop offset="0%" stopColor="#A855F7" />
                    <stop offset="100%" stopColor="#38BDF8" />
                  </linearGradient>
                </defs>
                <path
                  d="M28 20C20 20 15 27 16 35C12 38 11 46 16 51C16 58 22 63 30 62C33 65 38 66 40 62V19C37 16 31 16 28 20Z"
                  stroke="url(#brainGrad)"
                  strokeWidth="2.5"
                />
                <path
                  d="M52 20C60 20 65 27 64 35C68 38 69 46 64 51C64 58 58 63 50 62C47 65 42 66 40 62V19C43 16 49 16 52 20Z"
                  stroke="url(#brainGrad)"
                  strokeWidth="2.5"
                />
                <circle cx="28" cy="34" r="3" fill="#38BDF8" />
                <circle cx="52" cy="34" r="3" fill="#A855F7" />
                <circle cx="30" cy="48" r="2.5" fill="#A855F7" />
                <circle cx="50" cy="48" r="2.5" fill="#38BDF8" />
              </svg>
              <span className="mt-3 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#D7E2EA]">
                AI Neural Core
              </span>
            </motion.div>

            {/* Object 2: Python-inspired Object */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, 10, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
              className="glass-card mt-6 flex flex-col items-center justify-center rounded-3xl p-6 text-center shadow-[0_18px_50px_rgba(59,130,246,0.16)]"
            >
              <svg viewBox="0 0 80 80" className="h-16 w-16" fill="none" aria-hidden="true">
                <rect
                  x="18"
                  y="16"
                  width="30"
                  height="24"
                  rx="10"
                  fill="#3B82F6"
                  fillOpacity="0.25"
                  stroke="#38BDF8"
                  strokeWidth="2.2"
                />
                <rect
                  x="32"
                  y="40"
                  width="30"
                  height="24"
                  rx="10"
                  fill="#8B5CF6"
                  fillOpacity="0.25"
                  stroke="#A855F7"
                  strokeWidth="2.2"
                />
                <circle cx="27" cy="25" r="2.5" fill="#FFFFFF" />
                <circle cx="53" cy="55" r="2.5" fill="#FFFFFF" />
              </svg>
              <span className="mt-3 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#D7E2EA]">
                Python Engine
              </span>
            </motion.div>

            {/* Object 3: Abstract Futuristic Sphere */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, 8, 0], rotate: [0, 6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="glass-card flex flex-col items-center justify-center rounded-3xl p-6 text-center shadow-[0_18px_50px_rgba(56,189,248,0.14)]"
            >
              <div className="relative flex h-16 w-16 items-center justify-center">
                <div className="h-14 w-14 rounded-full bg-gradient-to-tr from-violet-600 via-indigo-500 to-sky-300 opacity-85 shadow-[0_0_30px_rgba(139,92,246,0.5)]" />
                <div className="absolute inset-0 rotate-12 rounded-full border border-white/30" />
              </div>
              <span className="mt-3 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#D7E2EA]">
                Quantum Sphere
              </span>
            </motion.div>

            {/* Object 4: Technology-inspired Geometric Object */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -9, 0], rotate: [0, -6, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="glass-card mt-6 flex flex-col items-center justify-center rounded-3xl p-6 text-center shadow-[0_18px_50px_rgba(168,85,247,0.14)]"
            >
              <svg viewBox="0 0 80 80" className="h-16 w-16" fill="none" aria-hidden="true">
                <polygon
                  points="40,12 66,27 66,53 40,68 14,53 14,27"
                  stroke="#A855F7"
                  strokeWidth="2.2"
                  fill="#8B5CF6"
                  fillOpacity="0.14"
                />
                <polygon
                  points="40,22 56,31 56,49 40,58 24,49 24,31"
                  stroke="#38BDF8"
                  strokeWidth="1.8"
                />
                <line x1="40" y1="12" x2="40" y2="68" stroke="rgba(255,255,255,0.25)" />
              </svg>
              <span className="mt-3 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#D7E2EA]">
                Vector Matrix
              </span>
            </motion.div>
          </div>
        </div>

        {/* Verified Statistics */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_STATS.map((stat, idx) => (
            <FadeIn key={stat.label} delay={0.08 * idx}>
              <div className="glass-card rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-violet-500/40">
                <p className="font-display text-4xl font-extrabold tracking-tight gradient-hero-text">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-[#D7E2EA]/85">{stat.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
