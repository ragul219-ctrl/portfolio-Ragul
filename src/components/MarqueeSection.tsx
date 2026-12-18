import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO } from "../data/skills";

function MarqueeTrack({
  items,
  direction,
}: {
  items: string[];
  direction: "ltr" | "rtl";
}) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="flex overflow-hidden py-2">
      <div
        className={`flex shrink-0 items-center gap-6 ${
          direction === "ltr" ? "animate-marquee-ltr" : "animate-marquee-rtl"
        }`}
      >
        {repeated.map((tech, idx) => (
          <div
            key={`${tech}-${idx}`}
            className="group inline-flex items-center gap-4 rounded-full border border-white/[0.07] bg-white/[0.02] px-6 py-3 opacity-75 transition-all duration-300 hover:border-violet-500/40 hover:bg-violet-500/10 hover:opacity-100"
          >
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-violet-500 to-sky-400 transition-transform duration-300 group-hover:scale-125" />
            <span className="whitespace-nowrap font-display text-lg font-bold uppercase tracking-[0.14em] text-[#D7E2EA] transition-colors group-hover:text-white sm:text-xl">
              {tech}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MarqueeSection() {
  return (
    <section
      id="marquee"
      aria-label="Core technologies marquee"
      className="marquee-wrapper relative overflow-hidden border-y border-white/[0.06] bg-[#0F0F13]/80 py-5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#0C0C0C] to-transparent sm:w-36"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#0C0C0C] to-transparent sm:w-36"
      />

      <div className="space-y-4">
        <MarqueeTrack items={MARQUEE_ROW_ONE} direction="ltr" />
        <MarqueeTrack items={MARQUEE_ROW_TWO} direction="rtl" />
      </div>
    </section>
  );
}
