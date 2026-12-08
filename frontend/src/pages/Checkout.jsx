import { useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { api, errMsg, imgUrl, money } from "../services/api.js";
import usePageTitle from "../hooks/usePageTitle.js";

export default function Checkout() {
  usePageTitle("Checkout");
  const { user } = useAuth();
  const { items, subtotal, delivery, total, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: user.name, phone: user.phone || "", address: "", city: "", postalCode: "", paymentMethod: "Cash on delivery" });
  const [state, setState] = useState({ busy: false, error: "" });
  const placed = useRef(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  if (!items.length && !placed.current) return <Navigate to="/cart" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setState({ busy: true, error: "" });
    try {
      const { paymentMethod, ...shipping } = form;
      const { data } = await api.post("/orders", { items: items.map((i) => ({ product: i.product._id, qty: i.qty })), shipping, paymentMethod });
      placed.current = true;
      clear();
      navigate("/dashboard", { state: { placed: data._id }, replace: true });
    } catch (err) {
      setState({ busy: false, error: errMsg(err) });
    }
  };

  return (
    <div className="page">
      <section className="sec">
        <h1 className="page-title">Checkout</h1>
        <div className="cart-layout">
          <form className="form-card" onSubmit={submit}>
            <h3>Delivery details</h3>
            <label className="field">Full name<input value={form.fullName} onChange={set("fullName")} required autoComplete="name" /></label>
            <label className="field">Phone<input value={form.phone} onChange={set("phone")} required autoComplete="tel" /></label>
            <label className="field">Address<input value={form.address} onChange={set("address")} required autoComplete="street-address" /></label>
            <div className="two">
              <label className="field">City<input value={form.city} onChange={set("city")} required autoComplete="address-level2" /></label>
              <label className="field">Postal code<input value={form.postalCode} onChange={set("postalCode")} required autoComplete="postal-code" /></label>
            </div>
            <label className="field">Payment<select value={form.paymentMethod} onChange={set("paymentMethod")}><option>Cash on delivery</option><option>Pay at pickup</option></select></label>
            {state.error && <p className="alert err" role="alert">{state.error}</p>}
            <button className="btn dark" disabled={state.busy}><span>{state.busy ? "Placing order…" : `Place order · ${money(total)}`}</span></button>
          </form>
          <aside className="summary">
            <h3>Your order</h3>
            {items.map(({ product, qty }) => (
              <div className="mini" key={product._id}><div className="frame"><img src={imgUrl(product.image)} alt="" /></div><span>{product.name} × {qty}</span><span>{money(product.price * qty)}</span></div>
            ))}
            <p><span>Subtotal</span><span>{money(subtotal)}</span></p>
            <p><span>Delivery</span><span>{delivery ? money(delivery) : "Free"}</span></p>
            <p className="tot"><span>Total</span><span>{money(total)}</span></p>
            <Link to="/cart" className="link">Edit cart</Link>
          </aside>
        </div>
      </section>
    </div>
  );
}
