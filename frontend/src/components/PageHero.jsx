import { motion } from "framer-motion";

// Dark title band used at the top of every inner page.
export default function PageHero({ eyebrow, title, children }) {
  return (
    <header className="page-hero">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.22, 0.8, 0.2, 1], delay: 0.3 }}>
        {eyebrow && <p className="tag">{eyebrow}</p>}
        <h1>{title}</h1>
        {children && <p className="sub">{children}</p>}
      </motion.div>
    </header>
  );
}
