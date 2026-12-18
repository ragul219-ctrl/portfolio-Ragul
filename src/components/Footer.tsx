import { ArrowUp, Github, Linkedin } from "lucide-react";

const LINKEDIN_URL =
  "https://www.linkedin.com/in/ragul0001?utm_source=share_via&utm_content=profile&utm_medium=member_android";

const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#08080B] py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-2xl font-extrabold uppercase tracking-wider text-white">
              RAGUL P
            </p>
            <p className="mt-1 font-display text-xs font-medium uppercase tracking-[0.2em] text-[#D7E2EA]/70">
              DESIGNED WITH PASSION. BUILT WITH INNOVATION.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#D7E2EA] transition hover:text-white"
              >
                {link.label}
              </a>
            ))}

            <span
              title="GitHub URL placeholder — add your GitHub URL"
              className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#D7E2EA]/55"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub (Pending)</span>
            </span>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#D7E2EA] transition hover:text-white"
            >
              <Linkedin className="h-3.5 w-3.5 text-sky-400" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-5 sm:flex-row sm:items-center">
          <p className="text-xs text-[#D7E2EA]/60">
            &copy; 2026 Ragul P. All Rights Reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-display text-xs font-semibold uppercase tracking-wider text-white transition hover:border-violet-400/50 hover:bg-white/[0.08]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-sky-400" />
          </button>
        </div>
      </div>
    </footer>
  );
}
