import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useAuth } from "../context/AuthContext.jsx";
import { errMsg } from "../services/api.js";
import usePageTitle from "../hooks/usePageTitle.js";

export default function Login() {
  usePageTitle("Log in");
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const from = useLocation().state?.from;
  const [form, setForm] = useState({ email: "", password: "", remember: false });
  const [show, setShow] = useState(false);
  const [state, setState] = useState({ busy: false, error: "" });

  if (user) return <Navigate to={from || "/dashboard"} replace />;

  const submit = async (e) => {
    e.preventDefault();
    setState({ busy: true, error: "" });
    try {
      const u = await login(form.email, form.password, form.remember);
      navigate(from || (u.role === "admin" ? "/admin" : "/dashboard"), { replace: true });
    } catch (err) {
      setState({ busy: false, error: errMsg(err) });
    }
  };

  return (
    <div className="page auth">
      <div className="auth-art"><img src="/images/roll.jpg" alt="" /></div>
      <form className="form-card" onSubmit={submit} noValidate>
        <h1>Welcome back</h1>
        <p className="muted">Log in to see your orders and check out faster.</p>
        <label className="field">Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required autoComplete="email" /></label>
        <label className="field">Password
          <span className="pw"><input type={show ? "text" : "password"} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required autoComplete="current-password" />
            <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}>{show ? <FiEyeOff /> : <FiEye />}</button></span>
        </label>
        <div className="between">
          <label className="check"><input type="checkbox" checked={form.remember} onChange={(e) => setForm({ ...form, remember: e.target.checked })} /> Remember me</label>
          <Link className="link" to="/forgot-password">Forgot password?</Link>
        </div>
        {state.error && <p className="alert err" role="alert">{state.error}</p>}
        <button className="btn dark block" disabled={state.busy}><span>{state.busy ? "Logging in…" : "Log in"}</span></button>
        <p className="muted small">New here? <Link className="link" to="/signup">Create an account</Link></p>
      </form>
    </div>
  );
}
