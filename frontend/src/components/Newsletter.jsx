import { useState } from "react";
import { Reveal } from "../animations/Reveal.jsx";
import { api, errMsg } from "../services/api.js";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState({ busy: false, msg: "", ok: false });

  const submit = async (e) => {
    e.preventDefault();
    setState({ busy: true, msg: "", ok: false });
    try {
      const { data } = await api.post("/contact/newsletter", { email });
      setState({ busy: false, msg: data.message, ok: true });
      setEmail("");
    } catch (err) {
      setState({ busy: false, msg: errMsg(err), ok: false });
    }
  };

  return (
    <section className="sec news">
      <Reveal><h2>Warm news,<br />once a week</h2></Reveal>
      <p>New bakes, seasonal menus and early access to limited batches.</p>
      <form onSubmit={submit} noValidate>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" aria-label="Email address" required />
        <button className="btn fill" disabled={state.busy}><span>{state.busy ? "Subscribing…" : "Subscribe"}</span></button>
      </form>
      <p className="msg" role="status">{state.msg}</p>
    </section>
  );
}
