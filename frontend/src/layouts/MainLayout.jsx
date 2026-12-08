import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import CustomCursor from "../components/CustomCursor.jsx";
import { startSmoothScroll, scrollToTop } from "../animations/smoothScroll.js";

export default function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => startSmoothScroll(), []); // start Lenis once, stop it on unmount
  useEffect(() => scrollToTop(), [pathname]); // every new page starts at the top

  return (
    <>
      <Navbar />
      <main key={pathname}><Outlet /></main>
      <Footer />
      <CustomCursor />
      {/* Page transition: a dark curtain covers the new page, then lifts away. */}
      <motion.div key={`c-${pathname}`} className="curtain" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} style={{ originY: 0 }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.1 }} aria-hidden="true" />
    </>
  );
}
