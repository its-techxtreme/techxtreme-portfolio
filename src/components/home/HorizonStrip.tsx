import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { TECH_MARQUEE } from "../../lib/constants";
import { CountUp } from "../ui/CountUp";

const stats = [
  { end: 350, suffix: "+", label: "Monthly organic visits (flagship directory)", highlight: false },
  { end: 2600, suffix: "+", label: "Active markets tracked (AI platform)", highlight: true },
  { value: "24/7", label: "Async delivery · Documented handover", highlight: false },
  { value: "7", label: "Production-grade builds in portfolio", highlight: false },
] as const;

export function HorizonStrip() {
  const items = [...TECH_MARQUEE, ...TECH_MARQUEE];
  const reduced = useReducedMotion();

  return (
    <section className="relative z-10 overflow-hidden border-y border-line bg-bg-2 py-14">
      <div className="relative overflow-hidden py-2">
        <div className="flex w-max animate-marquee">
          {items.map((t, i) => (
            <span
              key={`${t}-${i}`}
              className="flex items-center whitespace-nowrap px-6 font-display text-sm font-semibold uppercase tracking-[0.2em] text-muted"
            >
              {t}
              <span className="mx-6 text-accent" aria-hidden>
                ◆
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* The figures sit on one ruled row — number over caption, a hairline closing each cell */}
      <div className="relative z-10 mx-auto mt-10 max-w-site px-6 md:px-12">
        <div className="grid grid-cols-2 border-t border-line md:grid-cols-4">
          {stats.map((s, i) => (
            <StatCell key={s.label} stat={s} index={i} reduced={!!reduced} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCell({
  stat,
  index,
  reduced,
}: {
  stat: (typeof stats)[number];
  index: number;
  reduced: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <motion.div
      ref={ref}
      initial={reduced ? false : { opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="border-b border-line py-5 pr-5"
    >
      <strong
        className={`block font-display text-3xl font-semibold tracking-tight md:text-4xl ${
          stat.highlight ? "text-accent" : ""
        }`}
      >
        {"end" in stat ? <CountUp end={stat.end} suffix={stat.suffix} /> : stat.value}
      </strong>
      <span className="mt-1.5 block text-[0.8rem] leading-snug text-muted">{stat.label}</span>
    </motion.div>
  );
}
