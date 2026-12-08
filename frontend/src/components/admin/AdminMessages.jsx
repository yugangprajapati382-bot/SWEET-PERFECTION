import useFetch from "../../hooks/useFetch.js";
import { Loader, ErrorBox } from "../Status.jsx";
import { api } from "../../services/api.js";

export default function AdminMessages({ onChange }) {
  const { data, loading, error, reload } = useFetch("/contact");
  const toggle = async (m) => { await api.put(`/contact/${m._id}/read`, { read: !m.read }); reload(); onChange?.(); };

  return (
    <div>
      {loading && <Loader />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data?.map((m) => (
        <article className={`msg-card ${m.read ? "" : "unread"}`} key={m._id}>
          <div className="between"><strong>{m.subject}</strong><small className="muted">{new Date(m.createdAt).toLocaleString("en-IN")}</small></div>
          <p className="small"><a className="link" href={`mailto:${m.email}`}>{m.name} &lt;{m.email}&gt;</a></p>
          <p>{m.message}</p>
          <button className="link" onClick={() => toggle(m)}>{m.read ? "Mark as unread" : "Mark as read"}</button>
        </article>
      ))}
      {data && !data.length && <p className="muted">No messages yet.</p>}
    </div>
  );
}
