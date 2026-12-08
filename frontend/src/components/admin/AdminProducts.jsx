import { useState } from "react";
import useFetch from "../../hooks/useFetch.js";
import { Loader, ErrorBox } from "../Status.jsx";
import { api, errMsg, imgUrl, money } from "../../services/api.js";

const EMPTY = { name: "", description: "", price: "", stock: 20, category: "", featured: false };

export default function AdminProducts({ onChange }) {
  const cats = useFetch("/categories");
  const { data, loading, error, reload } = useFetch("/products", { limit: 100 });
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState({ text: "", ok: false });
  const [busy, setBusy] = useState(false);

  const reset = () => { setForm(EMPTY); setEditing(null); setFile(null); };
  const startEdit = (p) => {
    setEditing(p._id);
    setForm({ name: p.name, description: p.description, price: p.price, stock: p.stock, category: p.category?._id || "", featured: p.featured });
    setFile(null);
    document.getElementById("product-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg({ text: "", ok: false });
    // Multipart form data, because a photo can ride along with the text fields.
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (file) fd.append("image", file);
    try {
      editing ? await api.put(`/products/${editing}`, fd) : await api.post("/products", fd);
      setMsg({ text: editing ? "Product updated." : "Product added.", ok: true });
      reset(); reload(); onChange?.();
    } catch (err) {
      setMsg({ text: errMsg(err), ok: false });
    } finally {
      setBusy(false);
    }
  };

  const remove = async (p) => {
    if (!window.confirm(`Delete "${p.name}"? This can't be undone.`)) return;
    try { await api.delete(`/products/${p._id}`); reload(); onChange?.(); } catch (err) { setMsg({ text: errMsg(err), ok: false }); }
  };

  return (
    <div className="admin-grid">
      <form id="product-form" className="form-card" onSubmit={submit}>
        <h3>{editing ? "Edit product" : "Add a product"}</h3>
        <label className="field">Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label>
        <label className="field">Description<textarea rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
        <div className="two">
          <label className="field">Price (₹)<input type="number" min="0" step="1" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required /></label>
          <label className="field">Stock<input type="number" min="0" step="1" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} required /></label>
        </div>
        <label className="field">Category
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required>
            <option value="">Choose…</option>{cats.data?.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
        </label>
        <label className="field">Photo {editing && <small className="muted">(leave empty to keep the current one)</small>}
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFile(e.target.files[0] || null)} />
        </label>
        <label className="check"><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Show on the homepage</label>
        {msg.text && <p className={`alert ${msg.ok ? "ok" : "err"}`} role="status">{msg.text}</p>}
        <div className="cta"><button className="btn dark" disabled={busy}><span>{busy ? "Saving…" : editing ? "Save changes" : "Add product"}</span></button>{editing && <button type="button" className="btn" onClick={reset}><span>Cancel</span></button>}</div>
      </form>
      <div className="table-wrap">
        {loading && <Loader />}
        {error && <ErrorBox message={error} onRetry={reload} />}
        {data && (
          <table>
            <thead><tr><th></th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th></th></tr></thead>
            <tbody>
              {data.products.map((p) => (
                <tr key={p._id}>
                  <td><img className="thumb" src={imgUrl(p.image)} alt="" /></td>
                  <td>{p.name}{p.featured && <span className="badge">Featured</span>}</td><td>{p.category?.name}</td><td>{money(p.price)}</td><td>{p.stock}</td>
                  <td className="actions"><button className="link" onClick={() => startEdit(p)}>Edit</button><button className="link danger" onClick={() => remove(p)}>Delete</button></td>
                </tr>
              ))}
              {!data.products.length && <tr><td colSpan="6" className="muted">No products yet. Add your first one.</td></tr>}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
