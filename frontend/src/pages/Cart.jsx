import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import usePageTitle from "../hooks/usePageTitle.js";
import { imgUrl, money } from "../services/api.js";

export default function Cart() {
  usePageTitle("Your cart");
  const { items, setQty, remove, subtotal, delivery, total } = useCart();
  const { user } = useAuth();

  return (
    <div className="page">
      <section className="sec">
        <h1 className="page-title">Your cart</h1>
        {!items.length ? (
          <div className="empty-cart"><p className="muted">Your cart is empty. A roll or a croissant would help.</p><Link className="btn dark" to="/shop"><span>Browse the shop</span><i>&rarr;</i></Link></div>
        ) : (
          <div className="cart-layout">
            <div>
              {items.map(({ product, qty }) => (
                <div className="cart-row" key={product._id}>
                  <Link to={`/shop/${product._id}`} className="frame"><img src={imgUrl(product.image)} alt={product.name} /></Link>
                  <div>
                    <h3><Link to={`/shop/${product._id}`}>{product.name}</Link></h3>
                    <p className="muted">{money(product.price)} each</p>
                    <div className="qty"><button onClick={() => setQty(product._id, qty - 1)} aria-label="Fewer">&minus;</button><span>{qty}</span><button onClick={() => setQty(product._id, qty + 1)} aria-label="More">+</button></div>
                  </div>
                  <div className="line-end"><strong>{money(product.price * qty)}</strong><button className="link" onClick={() => remove(product._id)}>Remove</button></div>
                </div>
              ))}
            </div>
            <aside className="summary">
              <h3>Order summary</h3>
              <p><span>Subtotal</span><span>{money(subtotal)}</span></p>
              <p><span>Delivery</span><span>{delivery ? money(delivery) : "Free"}</span></p>
              <p className="tot"><span>Total</span><span>{money(total)}</span></p>
              <p className="muted small">Free delivery on orders over ₹1,000.</p>
              <Link className="btn dark block" to="/checkout"><span>{user ? "Proceed to checkout" : "Log in to checkout"}</span></Link>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
