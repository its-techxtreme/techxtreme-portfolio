import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { EMAIL, SOCIAL } from "../../lib/constants";
import { trackCta } from "../../lib/analytics";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const roles = ["Developer", "Designer", "Problem solver"];

const lines = ["Atharva", "Chavan"];

/** Sets a line in place with a top-down wipe, the way a title card is revealed. */
function Line({ children, delay }: { children: ReactNode; delay: number }) {
  const reduced = useReducedMotion();

  return (
    <span className="block whitespace-nowrap">
      <motion.span
        className="block"
        initial={
          reduced
            ? false
            : { opacity: 0, y: "0.4em", clipPath: "inset(0% -14% 100% -14%)" }
        }
        animate={{ opacity: 1, y: "0em", clipPath: "inset(-24% -14% -40% -14%)" }}
        transition={{ duration: 1.15, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? ["0%", "0%"] : ["0%", "-12%"]
  );
  const copyY = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? ["0%", "0%"] : ["0%", "10%"]
  );
  const drift = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1, 0.15]);

  return (
    <section
      ref={section}
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden pt-[max(6.5rem,calc(5rem+env(safe-area-inset-top,0px)))] pb-14"
    >
      {/* A soft bloom sits behind the portrait so he reads as lit rather than pasted on */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-[8%] right-[-12%] h-[70vmin] w-[70vmin] rounded-full opacity-70 blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--theme-accent) 34%, transparent), transparent 68%)",
        }}
        initial={reduced ? false : { opacity: 0, scale: 0.85 }}
        animate={{ opacity: 0.7, scale: 1 }}
        transition={{ duration: 1.8, delay: 0.5, ease: EASE }}
      />

      <div className="relative mx-auto grid w-full max-w-site grid-cols-1 items-end gap-10 px-4 sm:px-6 md:px-12 lg:grid-cols-12 lg:gap-6">
        <motion.div
          className="order-2 lg:order-1 lg:col-span-7"
          style={{ y: copyY, opacity: drift }}
        >
          <motion.p
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[0.7rem] font-medium tracking-[0.2em] uppercase text-muted"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          >
            {roles.map((role, index) => (
              <span key={role} className="flex items-center gap-2.5">
                {index > 0 && (
                  <span aria-hidden className="text-accent">
                    /
                  </span>
                )}
                {role}
              </span>
            ))}
          </motion.p>

          <h1 className="mt-5 font-display text-[clamp(3rem,16vw,9.5rem)] leading-[0.86] font-bold tracking-[-0.045em] uppercase lg:text-[clamp(2.8rem,10.5vw,9.5rem)]">
            <Line delay={0.3}>
              <span className="text-gradient block">{lines[0]}</span>
            </Line>
            <Line delay={0.42}>
              <span className="block text-ink">{lines[1]}</span>
            </Line>
          </h1>

          <motion.div
            className="mt-7 max-w-xl"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.75, ease: EASE }}
          >
            <span aria-hidden className="block h-px w-16 bg-accent" />
            <p className="mt-6 text-pretty text-[1.02rem] leading-relaxed text-muted sm:text-[1.1rem]">
              I take ideas from first sketch to shipped software — lead tools, automation,
              directories — and write about what the work teaches me.
            </p>
          </motion.div>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-3"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease: EASE }}
          >
            <Link
              to="/work"
              onClick={() => trackCta("Hero primary", window.location.pathname, "/work")}
              className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-4 text-[0.78rem] font-bold tracking-[0.1em] text-bg uppercase transition-all duration-300 hover:gap-4"
            >
              View selected work
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>

            <Link
              to="/contact"
              onClick={() => trackCta("Hero secondary", window.location.pathname, "/contact")}
              className="inline-flex items-center gap-2.5 rounded-full border border-line px-7 py-4 text-[0.78rem] font-bold tracking-[0.1em] uppercase text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              Let&apos;s talk
            </Link>
          </motion.div>

          <motion.div
            className="mt-9 flex items-center gap-4 font-mono text-[0.68rem] tracking-[0.18em] uppercase text-muted"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1, ease: EASE }}
          >
            <a
              href={SOCIAL.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-accent"
            >
              GitHub
            </a>
            <span aria-hidden className="h-px w-6 bg-line" />
            <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-accent">
              Email
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="order-1 relative lg:order-2 lg:col-span-5 lg:-mb-24"
          initial={reduced ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, delay: 0.35, ease: EASE }}
        >
          <motion.div style={{ y: portraitY }} className="relative">
            <img
              src="/assets/atharva-cutout.webp"
              width={986}
              height={1731}
              alt="Atharva Chavan standing with arms crossed in a dark green shirt"
              loading="eager"
              decoding="async"
              className="mx-auto block h-[46svh] w-auto max-w-full object-contain object-bottom drop-shadow-[0_30px_50px_rgba(0,0,0,0.18)] sm:h-[54svh] lg:h-[88svh]"
            />
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
      >
        <span className="font-mono text-[0.6rem] tracking-[0.28em] uppercase text-muted">
          Scroll
        </span>
        <span className="block h-10 w-px overflow-hidden bg-line">
          <motion.span
            className="block h-full w-full bg-accent"
            animate={reduced ? {} : { y: ["-100%", "100%"] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
