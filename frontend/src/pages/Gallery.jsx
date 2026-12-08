import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageHero from "../components/PageHero.jsx";
import { ImageReveal } from "../animations/Reveal.jsx";
import usePageTitle from "../hooks/usePageTitle.js";

const PHOTOS = [
  ["/images/roll.jpg", "Cinnamon roll with cream glaze and caramel", "wide"], ["/images/croissant.jpg", "Golden butter croissant"],
  ["/images/swirl-tall.jpg", "Cacao swirl morning bun", "tall"], ["/images/cafe.jpg", "The bakery in morning light", "wide"],
  ["/images/box-tall.jpg", "A morning bun in its gift box", "tall"], ["/images/roll-tall.jpg", "Caramel pooling around a roll"],
  ["/images/box.jpg", "Gift box with a cacao swirl bun", "wide"],
];

export default function Gallery() {
  usePageTitle("Gallery", "Photographs from the Maison Doré bakery.");
  const [open, setOpen] = useState(null);
  return (
    <>
      <PageHero eyebrow="Gallery" title="A closer look.">Click any photograph to see it large.</PageHero>
      <section className="sec">
        <div className="gal-grid">
          {PHOTOS.map(([src, alt, shape], i) => (
            <button key={src} className={`gal-item ${shape || ""}`} onClick={() => setOpen({ src, alt })} aria-label={`Open: ${alt}`}>
              <ImageReveal src={src} alt={alt} />
            </button>
          ))}
        </div>
      </section>
      <AnimatePresence>
        {open && (
          <motion.div className="modal-veil" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} role="dialog" aria-modal="true">
            <motion.img className="lightbox" src={open.src} alt={open.alt} initial={{ scale: 0.94 }} animate={{ scale: 1 }} exit={{ scale: 0.96 }} />
            <button className="x" aria-label="Close" onClick={() => setOpen(null)}>&times;</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
