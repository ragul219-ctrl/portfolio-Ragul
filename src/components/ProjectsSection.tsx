import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Award, CheckCircle2, Github, Info, X } from "lucide-react";
import { PROJECTS, ProjectItem } from "../data/projects";
import { FadeIn } from "./FadeIn";

function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.1 : 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white transition hover:border-violet-400/50"
              aria-label="Close project details"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
              PROJECT {project.number} // {project.shortName}
            </p>
            <h3
              id="modal-project-title"
              className="mt-2 pr-10 font-display text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl"
            >
              {project.title}
            </h3>

            <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#0E0E14]">
              <img
                src={project.screenshot}
                alt={project.screenshotAlt}
                className="h-56 w-full object-cover sm:h-64"
                loading="lazy"
              />
            </div>

            <p className="mt-6 text-base leading-relaxed text-[#D7E2EA]">{project.description}</p>

            {project.achievement && (
              <div className="mt-5 rounded-2xl border border-violet-500/35 bg-gradient-to-r from-violet-500/15 to-blue-500/10 p-4">
                <div className="flex items-start gap-3">
                  <Award className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                  <div className="text-sm">
                    <p className="font-semibold text-white">{project.achievement.award}</p>
                    <p className="mt-1 text-[#D7E2EA]">
                      Prize: <span className="font-semibold text-white">{project.achievement.prize}</span> • Role:{" "}
                      <span className="font-semibold text-white">{project.achievement.role}</span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6">
              <h4 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white">
                Key Features
              </h4>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-[#D7E2EA]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white">
                Technologies
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-xs font-medium text-[#D7E2EA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-wider text-white transition hover:opacity-90"
                >
                  <Github className="h-4 w-4" />
                  <span>Open GitHub Repository</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <div className="inline-flex items-center gap-2 rounded-xl border border-amber-400/25 bg-amber-400/10 px-4 py-2.5 text-xs text-amber-200">
                  <Info className="h-4 w-4 shrink-0" />
                  <span>
                    GitHub URL placeholder — add <code className="text-white">githubUrl</code> in{" "}
                    <code className="text-white">src/data/projects.ts</code> when ready.
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/15 px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-wider text-[#D7E2EA] transition hover:bg-white/[0.06] hover:text-white"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="projects" className="relative overflow-x-clip py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/3 h-[420px] w-[420px] rounded-full bg-blue-600/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <FadeIn>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-violet-400">
            03 // SELECTED WORKS
          </p>
          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2
              className="font-display font-bold uppercase tracking-tight text-white"
              style={{ fontSize: "clamp(2.25rem, 5vw, 4rem)" }}
            >
              FEATURED <span className="gradient-accent-text">PROJECTS</span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#D7E2EA]/80">
              End-to-end engineering across AI rehabilitation hardware, containerized fintech
              platforms, machine learning predictors, and career intelligence.
            </p>
          </div>
        </FadeIn>

        <div className="mt-10 space-y-6">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              style={{ top: `${88 + index * 14}px` }}
              className="glass-card group overflow-hidden rounded-3xl p-6 shadow-[0_24px_70px_rgba(0,0,0,0.55)] transition-colors duration-300 hover:border-violet-500/40 sm:p-8 lg:sticky"
            >
              <div className="grid items-center gap-8 lg:grid-cols-12">
                {/* Project Visual Placeholder */}
                <div className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#0E0E14] lg:col-span-5">
                  <img
                    src={project.screenshot}
                    alt={project.screenshotAlt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Project Info */}
                <div className="flex min-w-0 flex-col justify-between lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-sky-400">
                        PROJECT {project.number} • {project.shortName}
                      </span>

                      {project.achievement && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/40 bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-200">
                          <Award className="h-3.5 w-3.5 text-sky-300" />
                          <span>1st Place • ₹20,000</span>
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold uppercase leading-tight tracking-tight text-white sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#D7E2EA] sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#D7E2EA]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-wider text-white shadow-[0_0_24px_rgba(139,92,246,0.3)] transition hover:shadow-[0_0_32px_rgba(59,130,246,0.45)]"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-wider text-white transition hover:border-violet-400/50 hover:bg-white/[0.08]"
                      >
                        <Github className="h-4 w-4" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        title="Repository URL placeholder — click to view details"
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-wider text-[#D7E2EA]/75 transition hover:border-white/25 hover:text-white"
                      >
                        <Github className="h-4 w-4" />
                        <span>GitHub (URL Pending)</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
