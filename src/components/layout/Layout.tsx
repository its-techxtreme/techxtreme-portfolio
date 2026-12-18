import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useLenis } from "../../hooks/useLenis";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { ScrollProgress } from "./ScrollProgress";
import { SiteJsonLd } from "../seo/Seo";

export function Layout() {
  useLenis();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <SiteJsonLd />
      <ScrollProgress />
      <div className="pointer-events-none fixed inset-0 z-0 grid-bg" aria-hidden />
      {pathname !== "/" && <Navbar />}
      <div className="relative min-w-0 overflow-x-hidden">
        <Outlet />
      </div>
      <Footer />
    </>
  );
}
