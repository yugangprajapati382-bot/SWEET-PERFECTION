import { useState } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../animations/Reveal.jsx";
import { useCart } from "../context/CartContext.jsx";
import { imgUrl, money } from "../services/api.js";

export default function ProductCard({ product, onQuick, delay = 0 }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const soldOut = product.stock <= 0;

  const handleAdd = () => {
    add(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <Reveal delay={delay}>
      <article className="card">
        <div className="frame">
          <Link to={`/shop/${product._id}`} aria-label={product.name}><img src={imgUrl(product.image)} alt={product.name} loading="lazy" /></Link>
          {onQuick && <button className="qv" onClick={() => onQuick(product)}>Quick view</button>}
        </div>
        <div className="row"><h3><Link to={`/shop/${product._id}`}>{product.name}</Link></h3><span className="price">{money(product.price)}</span></div>
        <p>{product.description}</p>
        <button className="btn dark" disabled={soldOut} onClick={handleAdd}><span>{soldOut ? "Sold out" : added ? "Added ✓" : "Add to cart"}</span></button>
      </article>
    </Reveal>
  );
}
