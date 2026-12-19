import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import clsx from "clsx";
import { ThemeToggle } from "../ui/ThemeToggle";
import { trackCta } from "../../lib/analytics";
import { SOCIAL } from "../../lib/constants";

const links = [
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Lifts a label up from behind a hairline so it reads as being set into place. */
function Set({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduced = useReducedMotion();

  return (
    <span className="block overflow-hidden">
      <motion.span
        className="block"
        initial={reduced ? false : { y: "120%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function NavItem({ to, label, delay }: { to: string; label: string; delay: number }) {
  return (
    <li>
      <Set delay={delay}>
        <NavLink
          to={to}
          className={({ isActive }) =>
            clsx(
              "relative inline-flex items-center rounded-full px-4 py-2 text-[0.72rem] font-semibold tracking-[0.16em] uppercase transition-colors duration-300",
              isActive ? "text-ink" : "text-muted hover:text-ink"
            )
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <motion.span
                  layoutId="header-nav"
                  className="absolute inset-0 rounded-full border border-line bg-bg-2/70 backdrop-blur-xl"
                  transition={{ type: "spring", stiffness: 420, damping: 38 }}
                />
              )}
              <span className="relative">{label}</span>
            </>
          )}
        </NavLink>
      </Set>
    </li>
  );
}

function Status({ className }: { className?: string }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-[0.68rem] font-semibold tracking-[0.16em] uppercase text-muted",
        className
      )}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-70" />
        <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
      </span>
      Open to work
    </span>
  );
}

function Arrow({ className }: { className?: string }) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function MenuLines({ open }: { open: boolean }) {
  return (
    <span className="relative block h-3.5 w-4">
      <motion.span
        className="absolute top-0 left-0 h-[1.5px] w-full rounded-full bg-current"
        animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
      />
      <motion.span
        className="absolute bottom-0 left-0 h-[1.5px] w-full rounded-full bg-current"
        animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
      />
    </span>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [away, setAway] = useState(false);
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const reduced = useReducedMotion();
  const lastY = useRef(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = lastY.current;
    lastY.current = y;

    setScrolled(y > 28);
    if (menu) return;
    setAway(y > 240 && y > previous + 3);
  });

  useEffect(() => {
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  useEffect(() => {
    if (!menu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[9000] pt-[max(0.75rem,env(safe-area-inset-top,0px))]"
        initial={reduced ? false : { y: "-100%", opacity: 0 }}
        animate={{
          y: away && !menu ? "-130%" : 0,
          opacity: away && !menu ? 0 : 1,
        }}
        transition={{
          duration: away ? 0.5 : 0.9,
          ease: EASE,
          delay: away ? 0 : reduced ? 0 : 0.15,
        }}
      >
        <div className="pointer-events-none relative mx-auto h-16 w-full max-w-site px-4 sm:px-6 md:px-8">
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full border border-line bg-bg-2/70 backdrop-blur-2xl"
            style={{ boxShadow: "0 24px 60px -34px var(--theme-shadow)" }}
            initial={false}
            animate={{ opacity: scrolled ? 1 : 0, scale: scrolled ? 1 : 0.975 }}
            transition={{ duration: 0.55, ease: EASE }}
          />

          <div className="pointer-events-auto relative grid h-full grid-cols-[1fr_auto_1fr] items-center gap-3">
            <div className="flex min-w-0 items-center">
              <Link
                to="/"
                aria-label="AC Atharva Chavan — home"
                className="group flex shrink-0 items-center gap-2.5"
                onClick={() => trackCta("Brand mark", pathname, "/")}
              >
                <Set delay={0.2}>
                  <span className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-line bg-bg-2/60 font-display text-[0.8rem] font-bold tracking-tight text-accent transition-colors duration-300 group-hover:border-accent/50">
                      AC
                    </span>
                    <span className="hidden font-display text-[0.98rem] font-semibold tracking-[-0.015em] text-ink sm:block">
                      Atharva&nbsp;Chavan
                    </span>
                  </span>
                </Set>
              </Link>
            </div>

            <ul className="hidden items-center gap-1 md:flex">
              {links.map((link, index) => (
                <NavItem key={link.to} {...link} delay={0.28 + index * 0.07} />
              ))}
            </ul>

            <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-2.5">
              <Set delay={0.5}>
                <Status className="hidden lg:inline-flex" />
              </Set>

              <Set delay={0.56}>
                <ThemeToggle />
              </Set>

              <Set delay={0.62}>
                <Link
                  to="/contact"
                  onClick={() => trackCta("Header CTA", pathname, "/contact")}
                  className="group hidden items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[0.75rem] font-bold tracking-[0.1em] text-bg uppercase transition-all duration-300 hover:gap-3 sm:inline-flex"
                >
                  Let&apos;s talk
                  <Arrow className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Set>

              <button
                type="button"
                onClick={() => setMenu((open) => !open)}
                aria-label={menu ? "Close menu" : "Open menu"}
                aria-expanded={menu}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-bg-2/60 text-ink backdrop-blur-xl transition-colors duration-300 hover:border-accent/45 md:hidden"
              >
                <MenuLines open={menu} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.div
            className="fixed inset-0 z-[8999] flex flex-col bg-bg/92 px-6 pt-28 pb-10 backdrop-blur-2xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <nav className="flex flex-1 flex-col justify-center gap-1">
              {links.map((link, index) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.6, delay: 0.06 + index * 0.07, ease: EASE }}
                >
                  <NavLink
                    to={link.to}
                    onClick={() => setMenu(false)}
                    className={({ isActive }) =>
                      clsx(
                        "flex items-baseline gap-4 border-b border-line py-5 font-display text-[2.4rem] leading-none font-semibold tracking-[-0.03em] transition-colors",
                        isActive ? "text-accent" : "text-ink"
                      )
                    }
                  >
                    <span className="font-mono text-[0.62rem] font-medium tracking-[0.2em] text-muted">
                      0{index + 1}
                    </span>
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <motion.div
              className="flex flex-col gap-5"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: EASE }}
            >
              <Status />
              <div className="flex items-center justify-between gap-4">
                <a
                  href={SOCIAL.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-muted"
                >
                  GitHub
                </a>
                <Link
                  to="/contact"
                  onClick={() => setMenu(false)}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-[0.75rem] font-bold tracking-[0.1em] text-bg uppercase"
                >
                  Let&apos;s talk
                  <Arrow />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
