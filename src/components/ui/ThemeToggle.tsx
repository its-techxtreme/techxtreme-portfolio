import { motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";
import { useTheme } from "../../contexts/ThemeContext";

const SUN =
  "M12 4.5v-2M12 21.5v-2M4.5 12h-2M21.5 12h-2M6.4 6.4 5 5M19 19l-1.4-1.4M6.4 17.6 5 19M19 5l-1.4 1.4";
const MOON = "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z";

interface Props {
  className?: string;
}

export function ThemeToggle({ className }: Props) {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === "dark";
  const reduced = useReducedMotion();

  const spin = reduced ? { duration: 0 } : { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
      className={clsx(
        "group relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line",
        "bg-bg-2/50 backdrop-blur-xl transition-colors duration-300",
        "hover:border-accent/45 hover:bg-bg-2/80",
        className
      )}
    >
      <span aria-hidden className="absolute inset-0 grid place-items-center">
        <motion.svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          className={dark ? "text-accent" : "text-muted"}
          animate={
            dark
              ? { opacity: 1, rotate: 0, scale: 1 }
              : { opacity: 0, rotate: -75, scale: 0.5 }
          }
          transition={spin}
        >
          <circle cx="12" cy="12" r="4" />
          <path d={SUN} />
        </motion.svg>

        <motion.svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={dark ? "text-muted" : "text-accent"}
          animate={
            dark
              ? { opacity: 0, rotate: 75, scale: 0.5 }
              : { opacity: 1, rotate: 0, scale: 1 }
          }
          transition={spin}
        >
          <path d={MOON} />
        </motion.svg>
      </span>

      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{ boxShadow: "inset 0 0 0 1px var(--theme-accent)" }}
        initial={false}
        animate={{ opacity: dark ? 0.35 : 0 }}
        transition={{ duration: 0.4 }}
      />
    </button>
  );
}
