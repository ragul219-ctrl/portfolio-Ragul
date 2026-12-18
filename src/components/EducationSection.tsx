import { GraduationCap, MapPin } from "lucide-react";
import { FadeIn } from "./FadeIn";

export function EducationSection() {
  return (
    <section id="education" className="relative py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <FadeIn>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">
            06 // ACADEMIC FOUNDATION
          </p>
          <h2
            className="mt-3 font-display font-bold uppercase tracking-tight text-white"
            style={{ fontSize: "clamp(2.25rem, 5vw, 4rem)" }}
          >
            <span className="gradient-accent-text">EDUCATION</span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="relative mt-9 pl-6 sm:pl-10">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-2 top-2 w-[2px] bg-gradient-to-b from-sky-400 via-violet-500 to-transparent sm:left-3"
            />

            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[23px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-sky-400 bg-[#0C0C0C] shadow-[0_0_16px_rgba(56,189,248,0.75)] sm:-left-[35px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              </span>

              <div className="glass-card rounded-3xl p-7 transition-colors duration-300 hover:border-sky-400/40 sm:p-10">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/20 to-blue-500/15 text-sky-400">
                      <GraduationCap className="h-7 w-7" />
                    </span>

                    <div>
                      <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-violet-400">
                        Bachelor of Technology (B.Tech)
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
                        Rajalakshmi Engineering College
                      </h3>
                      <p className="mt-1.5 text-base font-medium text-[#D7E2EA]">
                        Department of Artificial Intelligence and Data Science
                      </p>
                      <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-[#D7E2EA]/75">
                        <MapPin className="h-4 w-4 text-sky-400" />
                        <span>Chennai, Tamil Nadu, India</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 sm:flex-nowrap">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-4 text-center">
                      <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#D7E2EA]/70">
                        Current Year
                      </p>
                      <p className="mt-1 font-display text-xl font-bold uppercase text-white">
                        Third Year
                      </p>
                    </div>

                    <div className="rounded-2xl border border-violet-500/35 bg-violet-500/10 px-6 py-4 text-center">
                      <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-violet-200">
                        CGPA
                      </p>
                      <p className="mt-1 font-display text-2xl font-extrabold gradient-hero-text">
                        7.64
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
