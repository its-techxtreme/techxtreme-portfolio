import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { getLenis, useLenis } from "../../hooks/useLenis";
import { Footer } from "./Footer";
import { SiteHeader } from "./SiteHeader";
import { ScrollProgress } from "./ScrollProgress";
import { SiteJsonLd } from "../seo/Seo";

/** Runs when a page enters, after the outgoing one has gone. */
function PageStart() {
  const { pathname } = useLocation();

  useEffect(() => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function Layout() {
  useLenis();
  const { pathname } = useLocation();
  const reduced = useReducedMotion();

  return (
    <>
      <SiteJsonLd />
      <ScrollProgress />
      <div className="pointer-events-none fixed inset-0 z-0 grid-bg" aria-hidden />
      <SiteHeader />
      <div className="relative min-w-0 overflow-x-hidden">
        {/* Keyed so each route mounts fresh and rises into place. No exit state to get stuck in. */}
        <motion.div
          key={pathname}
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <PageStart />
          <Outlet />
        </motion.div>
      </div>
      <Footer />
    </>
  );
}
