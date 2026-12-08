import { useState } from "react";
import useFetch from "../../hooks/useFetch.js";
import { Loader, ErrorBox } from "../Status.jsx";
import { api, errMsg, money, ORDER_STATUSES } from "../../services/api.js";

export default function AdminOrders({ onChange }) {
  const { data, loading, error, reload } = useFetch("/orders");
  const [msg, setMsg] = useState("");

  const setStatus = async (id, status) => {
    try { await api.put(`/orders/${id}/status`, { status }); setMsg(""); reload(); onChange?.(); } catch (err) { setMsg(errMsg(err)); }
  };

  return (
    <div className="table-wrap wide">
      {loading && <Loader />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {msg && <p className="alert err" role="alert">{msg}</p>}
      {data && (
        <table>
          <thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Deliver to</th><th>Total</th><th>Status</th></tr></thead>
          <tbody>
            {data.map((o) => (
              <tr key={o._id}>
                <td>#{o._id.slice(-6).toUpperCase()}<br /><small className="muted">{new Date(o.createdAt).toLocaleDateString("en-IN")}</small></td>
                <td>{o.user?.name || "Deleted user"}<br /><small className="muted">{o.user?.email}</small></td>
                <td>{o.items.map((i) => <div key={i._id}>{i.name} × {i.qty}</div>)}</td>
                <td><small>{o.shipping.fullName}, {o.shipping.address}, {o.shipping.city} {o.shipping.postalCode}<br />{o.shipping.phone} · {o.paymentMethod}</small></td>
                <td>{money(o.total)}</td>
                <td><select value={o.status} onChange={(e) => setStatus(o._id, e.target.value)} aria-label={`Status of order ${o._id.slice(-6)}`}>{ORDER_STATUSES.map((s) => <option key={s}>{s}</option>)}</select></td>
              </tr>
            ))}
            {!data.length && <tr><td colSpan="6" className="muted">No orders yet.</td></tr>}
          </tbody>
        </table>
      )}
    </div>
  );
}
