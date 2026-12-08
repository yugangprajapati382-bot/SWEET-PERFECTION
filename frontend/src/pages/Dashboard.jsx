import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { Loader, ErrorBox } from "../components/Status.jsx";
import useFetch from "../hooks/useFetch.js";
import usePageTitle from "../hooks/usePageTitle.js";
import { errMsg, imgUrl, money } from "../services/api.js";

export default function Dashboard() {
  usePageTitle("Your account");
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();
  const placed = useLocation().state?.placed;
  const { data: orders, loading, error, reload } = useFetch("/orders/mine");
  const [form, setForm] = useState({ name: user.name, phone: user.phone || "" });
  const [msg, setMsg] = useState({ text: "", ok: false });

  const save = async (e) => {
    e.preventDefault();
    try {
      await updateProfile(form);
      setMsg({ text: "Profile saved.", ok: true });
    } catch (err) {
      setMsg({ text: errMsg(err), ok: false });
    }
  };

  return (
    <div className="page">
      <section className="sec">
        <div className="head">
          <h1 className="page-title">Hello, {user.name.split(" ")[0]}</h1>
          <div className="cta">
            {user.role === "admin" && <Link className="btn dark" to="/admin"><span>Admin dashboard</span></Link>}
            <button className="btn" onClick={() => { logout(); navigate("/"); }}><span>Log out</span></button>
          </div>
        </div>
        {placed && <p className="alert ok" role="status">Thank you. Your order was placed and the bakery has been notified.</p>}
        <div className="split">
          <form className="form-card" onSubmit={save}>
            <h3>Your details</h3>
            <label className="field">Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label>
            <label className="field">Email<input value={user.email} disabled /></label>
            <label className="field">Phone<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required /></label>
            {msg.text && <p className={`alert ${msg.ok ? "ok" : "err"}`} role="status">{msg.text}</p>}
            <button className="btn dark"><span>Save changes</span></button>
          </form>
          <div>
            <h3>Previous orders</h3>
            {loading && <Loader />}
            {error && <ErrorBox message={error} onRetry={reload} />}
            {orders && !orders.length && <p className="muted">No orders yet. <Link className="link" to="/shop">Start with the shop</Link>.</p>}
            {orders?.map((o) => (
              <div className="order" key={o._id}>
                <div className="between"><strong>#{o._id.slice(-6).toUpperCase()}</strong><span className={`badge s-${o.status.replace(/\s/g, "").toLowerCase()}`}>{o.status}</span></div>
                <p className="muted small">{new Date(o.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} · {o.paymentMethod}</p>
                {o.items.map((i) => <div className="mini" key={i._id}><div className="frame"><img src={imgUrl(i.image)} alt="" /></div><span>{i.name} × {i.qty}</span><span>{money(i.price * i.qty)}</span></div>)}
                <p className="between"><span>Total</span><strong>{money(o.total)}</strong></p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
