import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { api, errMsg } from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import usePageTitle from "../hooks/usePageTitle.js";

export default function Contact() {
  usePageTitle("Contact", "Visit, call or write to Maison Doré.");
  const { user } = useAuth();
  const [params] = useSearchParams();
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", subject: params.get("topic") || "General enquiry", message: "" });
  const [state, setState] = useState({ busy: false, msg: "", ok: false });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setState({ busy: true, msg: "", ok: false });
    try {
      const { data } = await api.post("/contact", form);
      setState({ busy: false, msg: data.message, ok: true });
      setForm({ ...form, message: "" });
    } catch (err) {
      setState({ busy: false, msg: errMsg(err), ok: false });
    }
  };

  return (
    <>
      <PageHero eyebrow="Contact" title="Come say hello.">Questions, orders for events, or just a good word about the croissants.</PageHero>
      <section className="sec split">
        <div>
          <h3>Visit</h3><p className="muted">12 Rue Dorée, Old Town<br />Daily, 7am to 7pm</p>
          <h3 style={{ marginTop: "2rem" }}>Write</h3><p className="muted"><a href="mailto:hello@maisondore.example">hello@maisondore.example</a><br /><a href="tel:+910000000000">+91 00000 00000</a></p>
          <p className="muted fine-print">Address, phone and email are placeholders.</p>
        </div>
        <form className="form-card" onSubmit={submit} noValidate>
          <label className="field">Your name<input value={form.name} onChange={set("name")} required autoComplete="name" /></label>
          <label className="field">Email<input type="email" value={form.email} onChange={set("email")} required autoComplete="email" /></label>
          <label className="field">Subject<input value={form.subject} onChange={set("subject")} /></label>
          <label className="field">Message<textarea rows="5" value={form.message} onChange={set("message")} required maxLength="2000" /></label>
          {state.msg && <p className={`alert ${state.ok ? "ok" : "err"}`} role="status">{state.msg}</p>}
          <button className="btn dark" disabled={state.busy}><span>{state.busy ? "Sending…" : "Send message"}</span></button>
        </form>
      </section>
    </>
  );
}
