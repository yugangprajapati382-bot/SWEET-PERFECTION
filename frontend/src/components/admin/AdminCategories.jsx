import { useState } from "react";
import useFetch from "../../hooks/useFetch.js";
import { Loader, ErrorBox } from "../Status.jsx";
import { api, errMsg } from "../../services/api.js";

export default function AdminCategories() {
  const { data, loading, error, reload } = useFetch("/categories");
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(null); // { id, name }
  const [msg, setMsg] = useState({ text: "", ok: false });

  const run = async (fn, okText) => {
    try { await fn(); setMsg({ text: okText, ok: true }); reload(); } catch (err) { setMsg({ text: errMsg(err), ok: false }); }
  };

  return (
    <div className="admin-grid">
      <form className="form-card" onSubmit={(e) => { e.preventDefault(); run(async () => { await api.post("/categories", { name }); setName(""); }, "Category added."); }}>
        <h3>Add a category</h3>
        <label className="field">Name<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
        {msg.text && <p className={`alert ${msg.ok ? "ok" : "err"}`} role="status">{msg.text}</p>}
        <button className="btn dark"><span>Add category</span></button>
      </form>
      <div className="table-wrap">
        {loading && <Loader />}
        {error && <ErrorBox message={error} onRetry={reload} />}
        {data && (
          <table>
            <thead><tr><th>Name</th><th>Products</th><th></th></tr></thead>
            <tbody>
              {data.map((c) => (
                <tr key={c._id}>
                  <td>{editing?.id === c._id ? <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} autoFocus /> : c.name}</td>
                  <td>{c.count}</td>
                  <td className="actions">
                    {editing?.id === c._id ? (
                      <><button className="link" onClick={() => run(async () => { await api.put(`/categories/${c._id}`, { name: editing.name }); setEditing(null); }, "Category renamed.")}>Save</button>
                        <button className="link" onClick={() => setEditing(null)}>Cancel</button></>
                    ) : (
                      <><button className="link" onClick={() => setEditing({ id: c._id, name: c.name })}>Rename</button>
                        <button className="link danger" onClick={() => window.confirm(`Delete "${c.name}"?`) && run(() => api.delete(`/categories/${c._id}`), "Category deleted.")}>Delete</button></>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
