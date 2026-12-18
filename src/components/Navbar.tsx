import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "SKILLS", href: "#skills" },
  { label: "PROJECTS", href: "#projects" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "CONTACT", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#0C0C0C]/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#home"
          className="group inline-flex items-center gap-3 text-white focus:outline-none"
          aria-label="Ragul P Home"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/40 bg-gradient-to-br from-violet-600/30 to-blue-600/20 font-display text-sm font-bold tracking-wider text-white shadow-[0_0_20px_rgba(139,92,246,0.25)] transition-transform duration-300 group-hover:scale-105">
            RP
          </span>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold uppercase tracking-wider leading-none">
              RAGUL P
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#D7E2EA]/65">
              AI &amp; Data Science
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#D7E2EA] transition-colors duration-200 hover:text-white"
            >
              {item.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-violet-500 to-sky-400 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition hover:border-violet-400/50 md:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX: shouldReduceMotion ? scrollYProgress : scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-violet-500 via-indigo-500 to-sky-400"
      />

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.1 : 0.25 }}
            className="overflow-hidden border-t border-white/[0.06] bg-[#0C0C0C]/95 backdrop-blur-xl md:hidden"
            aria-label="Mobile Navigation"
          >
            <div className="flex flex-col space-y-1 px-6 py-5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 font-display text-sm font-semibold uppercase tracking-[0.16em] text-[#D7E2EA] transition hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
