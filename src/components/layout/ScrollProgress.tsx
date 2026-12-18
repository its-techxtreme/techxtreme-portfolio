import { motion, useScroll, useSpring } from "framer-motion";

/**
 * A cobalt hairline across the very top that fills as the page is read —
 * the quiet signal of how much is left, and that the page is alive.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[80] h-0.5 origin-left bg-accent"
      style={{ scaleX }}
      aria-hidden
    />
  );
}