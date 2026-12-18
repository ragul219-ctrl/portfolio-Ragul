import { MouseEvent, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import ragulPortrait from "../assets/ragul-portrait.jpg";
import { ContactButton } from "./ContactButton";

const FLOATING_TECH_LABELS = [
  { label: "AI / ML", position: "top-4 -left-2 sm:-left-6", delay: 0 },
  { label: "PYTHON", position: "top-12 -right-2 sm:-right-6", delay: 0.4 },
  { label: "DATA SCIENCE", position: "bottom-20 -left-2 sm:-left-8", delay: 0.8 },
  { label: "GENERATIVE AI", position: "bottom-12 -right-2 sm:-right-7", delay: 1.2 },
  { label: "DEVOPS", position: "-bottom-3 left-1/2 -translate-x-1/2", delay: 1.6 },
];

export function HeroSection() {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (event.clientX - rect.left) / rect.width - 0.5;
    const yPct = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden pt-24 pb-8 grid-bg"
    >
      {/* Ambient Radial Lights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full bg-violet-600/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-[460px] w-[460px] rounded-full bg-blue-600/15 blur-[140px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-5 py-6 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left Content */}
        <div className="lg:col-span-7">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D7E2EA]"
          >
            <Sparkles className="h-3.5 w-3.5 text-violet-400" />
            <span>Aspiring AI Engineer • Python Developer</span>
          </motion.div>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-extrabold uppercase leading-[0.95] tracking-tight gradient-hero-text"
            style={{ fontSize: "clamp(3.1rem, 7.6vw, 6.25rem)" }}
          >
            HI, I&apos;M RAGUL
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mt-4 font-display text-xl font-semibold uppercase tracking-[0.18em] text-sky-300 sm:text-2xl"
          >
            AI &amp; DATA SCIENCE STUDENT
          </motion.p>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#D7E2EA] sm:text-lg"
          >
            Passionate about building intelligent solutions, exploring emerging technologies,
            and transforming innovative ideas into real-world applications.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <ContactButton
              href="#projects"
              label="EXPLORE MY WORK"
              variant="secondary"
            />
            <ContactButton
              href="#contact"
              label="CONTACT ME"
              variant="primary"
            />
          </motion.div>
        </div>

        {/* Right 3D Portrait Area */}
        <div className="relative flex items-center justify-center lg:col-span-5">
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-full max-w-[380px] [perspective:1100px]"
          >
            {/* Outer Orbital Ring */}
            <motion.div
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute -inset-6 rounded-full border border-dashed border-violet-500/25"
            />

            <motion.div
              style={shouldReduceMotion ? undefined : { rotateX, rotateY }}
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: [0, -10, 0],
                    }
              }
              transition={{
                y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
              }}
              className="relative rounded-3xl border border-white/15 bg-gradient-to-br from-violet-500/15 via-[#13131A] to-blue-500/15 p-2.5 shadow-[0_24px_80px_rgba(91,33,182,0.35)] [transform-style:preserve-3d]"
            >
              <div className="relative overflow-hidden rounded-2xl bg-[#0E0E14]">
                <img
                  src={ragulPortrait}
                  alt="Ragul P — AI & Data Science Student"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0C0C0C]/80 via-[#0C0C0C]/25 to-transparent"
                />
              </div>

              {/* Floating Tech Labels */}
              {FLOATING_TECH_LABELS.map((item) => (
                <motion.div
                  key={item.label}
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: [0, -6, 0],
                        }
                  }
                  transition={{
                    duration: 3.6,
                    delay: item.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`absolute z-20 whitespace-nowrap rounded-full border border-white/15 bg-[#12121A]/90 px-3.5 py-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D7E2EA] shadow-[0_8px_24px_rgba(0,0,0,0.5)] backdrop-blur-md ${item.position}`}
                >
                  <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-violet-400 align-middle" />
                  {item.label}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-4 border-t border-white/[0.06] px-5 pt-6 sm:flex-row sm:items-center sm:px-8">
        <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-[#D7E2EA]/80 sm:text-sm">
          BUILDING THE FUTURE WITH INTELLIGENCE AND INNOVATION.
        </p>

        <a
          href="#marquee"
          className="group inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#D7E2EA]/80 transition hover:text-white"
        >
          <span>Scroll Down</span>
          <motion.span
            animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] group-hover:border-violet-400/60"
          >
            <ArrowDown className="h-3.5 w-3.5 text-sky-400" />
          </motion.span>
        </a>
      </div>
    </section>
  );
}
