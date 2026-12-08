import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const REVIEWS = [
  ["The croissant shatters, then melts. I now plan my Saturdays around it.", "Anaya M., regular since opening week"],
  ["The cinnamon roll arrived warm and the glaze was still soft. Worth every bite.", "Rohan P., gift box customer"],
  ["Quiet, sunlit, and the coffee is as good as the pastry. A rare combination.", "Meera S., neighbour"],
];

export default function ReviewSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (n) => setI((n + REVIEWS.length) % REVIEWS.length);

  // Auto-advance, but stop if the visitor prefers reduced motion or is interacting.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % REVIEWS.length), 6500);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section className="sec reviews" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <h2 style={{ marginBottom: "3rem" }}>Kind words</h2>
      <div className="slides" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.figure key={i} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.6 }}>
            <blockquote>{REVIEWS[i][0]}</blockquote>
            <cite>{REVIEWS[i][1]}</cite>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="ctrl"><button onClick={() => go(i - 1)} aria-label="Previous review">&larr;</button><button onClick={() => go(i + 1)} aria-label="Next review">&rarr;</button></div>
    </section>
  );
}
