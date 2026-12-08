import { motion } from "framer-motion";

const ease = [0.22, 0.8, 0.2, 1];

// Fades and lifts its children in the first time they scroll into view.
export function Reveal({ children, delay = 0, y = 36, as = "div", className, style }) {
  const Tag = motion[as];
  return (
    <Tag className={className} style={style} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 0.9, delay, ease }}>
      {children}
    </Tag>
  );
}

// Image curtain: the frame opens from the bottom while the photo settles from a slight zoom.
export function ImageReveal({ src, alt, className = "", style }) {
  return (
    <motion.div className={`frame ${className}`} style={style} initial={{ clipPath: "inset(100% 0 0 0)" }}
      whileInView={{ clipPath: "inset(0% 0 0 0)" }} viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}>
      <motion.img src={src} alt={alt} loading="lazy" initial={{ scale: 1.25 }} whileInView={{ scale: 1 }}
        viewport={{ once: true }} transition={{ duration: 1.8, ease }} />
    </motion.div>
  );
}
