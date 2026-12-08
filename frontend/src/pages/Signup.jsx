import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useAuth } from "../context/AuthContext.jsx";
import { errMsg } from "../services/api.js";
import usePageTitle from "../hooks/usePageTitle.js";

export default function Signup() {
  usePageTitle("Create account");
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirmPassword: "" });
  const [show, setShow] = useState(false);
  const [state, setState] = useState({ busy: false, error: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  if (user) return <Navigate to="/dashboard" replace />;

  const submit = async (e) => {
    e.preventDefault();
    // Quick checks here save a round trip. The server checks everything again.
    if (form.password !== form.confirmPassword) return setState({ busy: false, error: "The two passwords don't match." });
    setState({ busy: true, error: "" });
    try {
      await register(form);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setState({ busy: false, error: errMsg(err) });
    }
  };

  return (
    <div className="page auth">
      <div className="auth-art"><img src="/images/croissant.jpg" alt="" /></div>
      <form className="form-card" onSubmit={submit} noValidate>
        <h1>Create your account</h1>
        <label className="field">Full name<input value={form.name} onChange={set("name")} required autoComplete="name" /></label>
        <label className="field">Email<input type="email" value={form.email} onChange={set("email")} required autoComplete="email" /></label>
        <label className="field">Phone number<input type="tel" value={form.phone} onChange={set("phone")} required autoComplete="tel" /></label>
        <label className="field">Password
          <span className="pw"><input type={show ? "text" : "password"} value={form.password} onChange={set("password")} required autoComplete="new-password" />
            <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}>{show ? <FiEyeOff /> : <FiEye />}</button></span>
          <small className="muted">At least 8 characters, with a letter and a number.</small>
        </label>
        <label className="field">Confirm password<input type={show ? "text" : "password"} value={form.confirmPassword} onChange={set("confirmPassword")} required autoComplete="new-password" /></label>
        {state.error && <p className="alert err" role="alert">{state.error}</p>}
        <button className="btn dark block" disabled={state.busy}><span>{state.busy ? "Creating…" : "Create account"}</span></button>
        <p className="muted small">Already registered? <Link className="link" to="/login">Log in</Link></p>
      </form>
    </div>
  );
}
