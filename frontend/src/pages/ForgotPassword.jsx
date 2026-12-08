import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api, errMsg } from "../services/api.js";
import usePageTitle from "../hooks/usePageTitle.js";

// One page, two jobs: ask for a reset link, or (with a token in the URL) choose a new password.
export default function ForgotPassword() {
  const { token } = useParams();
  usePageTitle(token ? "Choose a new password" : "Forgot password");
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", confirmPassword: "" });
  const [state, setState] = useState({ busy: false, msg: "", ok: false, devUrl: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setState({ busy: true, msg: "", ok: false, devUrl: "" });
    try {
      const { data } = token
        ? await api.post(`/auth/reset-password/${token}`, { password: form.password, confirmPassword: form.confirmPassword })
        : await api.post("/auth/forgot-password", { email: form.email });
      setState({ busy: false, msg: data.message, ok: true, devUrl: data.devResetUrl || "" });
      if (token) setTimeout(() => navigate("/login"), 1800);
    } catch (err) {
      setState({ busy: false, msg: errMsg(err), ok: false, devUrl: "" });
    }
  };

  return (
    <div className="page auth">
      <div className="auth-art"><img src="/images/swirl-tall.jpg" alt="" /></div>
      <form className="form-card" onSubmit={submit} noValidate>
        <h1>{token ? "Choose a new password" : "Forgot your password?"}</h1>
        {!token ? (
          <>
            <p className="muted">Enter your email and we'll send you a reset link.</p>
            <label className="field">Email<input type="email" value={form.email} onChange={set("email")} required autoComplete="email" /></label>
          </>
        ) : (
          <>
            <label className="field">New password<input type="password" value={form.password} onChange={set("password")} required autoComplete="new-password" /></label>
            <label className="field">Confirm new password<input type="password" value={form.confirmPassword} onChange={set("confirmPassword")} required autoComplete="new-password" /></label>
          </>
        )}
        {state.msg && <p className={`alert ${state.ok ? "ok" : "err"}`} role="status">{state.msg}</p>}
        {/* Only present in development, when no mail server is connected yet. */}
        {state.devUrl && <p className="small">Dev only: <a className="link" href={state.devUrl}>open the reset link</a></p>}
        <button className="btn dark block" disabled={state.busy}><span>{state.busy ? "Please wait…" : token ? "Update password" : "Send reset link"}</span></button>
        <p className="muted small"><Link className="link" to="/login">Back to log in</Link></p>
      </form>
    </div>
  );
}
