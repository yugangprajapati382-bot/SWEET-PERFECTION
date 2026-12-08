import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ImageReveal, Reveal } from "../animations/Reveal.jsx";
import { Loader, ErrorBox } from "../components/Status.jsx";
import { useCart } from "../context/CartContext.jsx";
import useFetch from "../hooks/useFetch.js";
import usePageTitle from "../hooks/usePageTitle.js";
import { imgUrl, money } from "../services/api.js";

export default function ProductDetails() {
  const { id } = useParams();
  const { data: p, loading, error, reload } = useFetch(`/products/${id}`);
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  usePageTitle(p?.name || "Product", p?.description);

  if (loading) return <div className="page"><Loader /></div>;
  if (error) return <div className="page sec"><ErrorBox message={error} onRetry={reload} /><p><Link to="/shop" className="link">Back to the shop</Link></p></div>;

  return (
    <div className="page">
      <section className="sec split detail">
        <ImageReveal src={imgUrl(p.image)} alt={p.name} style={{ aspectRatio: "4/5" }} />
        <Reveal>
          <p className="tag"><Link to="/shop">Shop</Link> / <Link to={`/shop?category=${p.category?.slug}`}>{p.category?.name}</Link></p>
          <h1 className="detail-title">{p.name}</h1>
          <p className="price big">{money(p.price)}</p>
          <p className="muted">{p.description}</p>
          <p className="muted" style={{ margin: "1rem 0 1.6rem" }}>{p.stock > 0 ? (p.stock < 10 ? `Only ${p.stock} left today` : "Baked fresh today") : "Sold out for today"}</p>
          {p.stock > 0 && (
            <>
              <div className="qty"><button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Fewer">&minus;</button><span>{qty}</span><button onClick={() => setQty((q) => Math.min(p.stock, q + 1))} aria-label="More">+</button></div>
              <div className="cta" style={{ marginTop: "1.6rem" }}>
                <button className="btn dark" onClick={() => { add(p, qty); setAdded(true); setTimeout(() => setAdded(false), 1500); }}><span>{added ? "Added ✓" : "Add to cart"}</span></button>
                <Link className="btn" to="/cart"><span>View cart</span><i>&rarr;</i></Link>
              </div>
            </>
          )}
        </Reveal>
      </section>
    </div>
  );
}
