import { motion, useReducedMotion } from "framer-motion";

export function SectionLabel({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  return (
    <p className="mb-4 flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.2em] text-accent">
      {/* The rule draws itself out to the label as the section arrives */}
      <motion.span
        className="h-px w-8 bg-accent"
        aria-hidden
        initial={reduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ originX: 0 }}
      />
      {children}
    </p>
  );
}