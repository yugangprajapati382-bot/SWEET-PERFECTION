import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "../context/CartContext.jsx";
import { imgUrl, money } from "../services/api.js";

export default function QuickView({ product, onClose }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);

  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => setQty(1), [product]);
  useEffect(() => {
    if (!product) return;
    const onKey = (e) => e.key === "Escape" && closeRef.current();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div className="modal-veil" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div className="modal" data-lenis-prevent role="dialog" aria-modal="true" aria-label={product.name} onClick={(e) => e.stopPropagation()}
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 0.8, 0.2, 1] }}>
            <button className="x" onClick={onClose} aria-label="Close">&times;</button>
            <div className="frame"><img src={imgUrl(product.image)} alt={product.name} /></div>
            <div className="modal-body">
              <p className="tag">{product.category?.name}</p>
              <h3>{product.name}</h3>
              <p className="muted">{product.description}</p>
              <p className="price">{money(product.price)}</p>
              {product.stock > 0 ? (
                <>
                  <div className="qty"><button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Fewer">&minus;</button><span>{qty}</span><button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} aria-label="More">+</button></div>
                  <div className="cta" style={{ marginTop: "1.4rem" }}>
                    <button className="btn dark" onClick={() => { add(product, qty); onClose(); }}><span>Add to cart</span></button>
                    <Link className="btn" to={`/shop/${product._id}`} onClick={onClose}><span>Full details</span></Link>
                  </div>
                </>
              ) : <p className="alert err">Sold out for today.</p>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
