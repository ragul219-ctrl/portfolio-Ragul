import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { FadeIn } from "./FadeIn";

interface ExperienceItem {
  number: string;
  role: string;
  company: string;
  duration: string;
  description: string;
  learnings: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    number: "01",
    role: "DevOps Intern",
    company: "Scalezee Technologies Pvt. Ltd., Chennai",
    duration: "June 2026 – July 2026",
    description:
      "Worked on practical DevOps concepts involving Docker and Kubernetes, gaining hands-on exposure to container creation, management, and application deployment workflows.",
    learnings: [
      "Docker containerization",
      "Kubernetes fundamentals",
      "Application deployment",
      "DevOps workflows",
    ],
  },
  {
    number: "02",
    role: "Industrial Intern",
    company: "Hyundai Motor India Limited",
    duration: "December 2025",
    description:
      "Completed a 15-day industrial internship involving manual data collection, data cleaning, and data analysis while gaining exposure to automotive manufacturing workflows and quality checks.",
    learnings: [
      "Industrial data collection",
      "Data cleaning",
      "Data analysis",
      "Manufacturing workflows",
      "Quality control processes",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <FadeIn>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">
            04 // INDUSTRY JOURNEY
          </p>
          <h2
            className="mt-3 font-display font-bold uppercase tracking-tight text-white"
            style={{ fontSize: "clamp(2.25rem, 5vw, 4rem)" }}
          >
            MY <span className="gradient-accent-text">EXPERIENCE</span>
          </h2>
        </FadeIn>

        <div className="relative mt-10 pl-6 sm:pl-10">
          {/* Animated Vertical Timeline Rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-2 w-[2px] bg-gradient-to-b from-violet-500 via-blue-500 to-transparent sm:left-3"
          />

          <div className="space-y-6">
            {EXPERIENCES.map((exp, idx) => (
              <FadeIn key={exp.number} delay={idx * 0.12}>
                <div className="relative">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[23px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-violet-400 bg-[#0C0C0C] shadow-[0_0_16px_rgba(139,92,246,0.75)] sm:-left-[35px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                  </span>

                  <div className="glass-card rounded-3xl p-7 transition-colors duration-300 hover:border-violet-500/40 sm:p-9">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-violet-400">
                          EXPERIENCE {exp.number}
                        </span>
                        <h3 className="mt-1.5 font-display text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
                          {exp.role}
                        </h3>
                        <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-sky-300 sm:text-base">
                          <Briefcase className="h-4 w-4" />
                          <span>{exp.company}</span>
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#D7E2EA]">
                        <Calendar className="h-3.5 w-3.5 text-violet-400" />
                        <span>{exp.duration}</span>
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-[#D7E2EA] sm:text-base">
                      {exp.description}
                    </p>

                    <div className="mt-6 border-t border-white/[0.06] pt-5">
                      <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#D7E2EA]/70">
                        Key Learning
                      </p>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                        {exp.learnings.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-sm text-[#D7E2EA]"
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
