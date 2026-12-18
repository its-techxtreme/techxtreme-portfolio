import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

/** How long each voice holds the stage before the next one fades in. */
const HOLD_MS = 6000;

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join("");
}

/**
 * One voice at a time: the quotes share a single grid cell so the tallest sets
 * the height, and each swap is a fade with a soft blur. Pauses while the reader
 * hovers or focuses inside, and never auto-plays under reduced motion.
 */
export function TestimonialStage({ items }: { items: Testimonial[] }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused || items.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, HOLD_MS);
    return () => window.clearInterval(timer);
  }, [reduced, paused, items.length]);

  const active = items[index];

  return (
    <div
      className="rounded-card border border-line bg-bg-2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="p-6 sm:p-8">
        <span aria-hidden className="block font-display text-4xl font-bold leading-none text-accent">
          &ldquo;
        </span>

        {/* Quotes all sit in one grid cell, so the stage never jumps height */}
        <div className="mt-3 grid" aria-live="polite">
          {items.map((t, i) => (
            <motion.p
              key={t.name}
              className="[grid-area:1/1] font-display text-lg font-light leading-relaxed text-zinc-100 sm:text-xl light:text-light-primary"
              initial={false}
              animate={{
                opacity: i === index ? 1 : 0,
                filter: reduced || i === index ? "blur(0px)" : "blur(6px)",
              }}
              transition={{ duration: reduced ? 0.2 : 0.55, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden={i !== index}
            >
              {t.quote}
            </motion.p>
          ))}
        </div>
      </div>

      <div className="border-t border-line">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 p-6 sm:p-8 sm:pt-6">
          {/* Pick a voice: the initials stand in for a photo, in cobalt */}
          <div className="flex items-center gap-3">
            {items.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show ${t.name}’s note`}
                aria-current={i === index}
                className={clsx(
                  "grid h-9 w-9 place-items-center rounded-full border font-mono text-[0.7rem] font-semibold transition",
                  i === index
                    ? "border-accent bg-accent text-bg"
                    : "border-line text-muted hover:border-accent/50 hover:text-accent"
                )}
              >
                {initials(t.name)}
              </button>
            ))}
          </div>

          <span className="hidden h-8 w-px bg-line sm:block" aria-hidden />

          {/* Name and role crossfade with the quote */}
          <div className="grid min-h-[44px] flex-1 items-center">
            {items.map((t, i) => (
              <motion.div
                key={t.name}
                className="[grid-area:1/1] text-sm"
                initial={false}
                animate={{ opacity: i === index ? 1 : 0 }}
                transition={{ duration: reduced ? 0.2 : 0.45, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden={i !== index}
              >
                <strong className="block font-semibold text-accent">{t.name}</strong>
                <span className="text-muted">{t.role}</span>
              </motion.div>
            ))}
          </div>

          {!reduced && items.length > 1 && (
            <span className="ml-auto h-px w-16 min-w-16 overflow-hidden rounded-full bg-line" aria-hidden>
              <motion.span
                key={index}
                className="block h-full w-full origin-left bg-accent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: HOLD_MS / 1000, ease: "linear" }}
              />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}