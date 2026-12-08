import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiShoppingBag, FiUser } from "react-icons/fi";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const LINKS = [["/", "Home"], ["/about", "About"], ["/collections", "Collections"], ["/services", "Services"], ["/gallery", "Gallery"], ["/contact", "Contact"], ["/shop", "Shop"]];

export default function Navbar() {
  const { pathname } = useLocation();
  const { count } = useCart();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]); // close the menu after navigating

  // Transparent over the hero on the homepage, solid everywhere else.
  const solid = pathname !== "/" || scrolled;

  return (
    <header className={`nav ${solid ? "solid" : ""} ${open ? "open" : ""}`}>
      <Link className="logo" to="/">Maison <em>Doré</em></Link>
      <nav className="links" aria-label="Main">
        {LINKS.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => (isActive ? "active" : "")}>{label}</NavLink>
        ))}
      </nav>
      <div className="nav-icons">
        <Link to={user ? "/dashboard" : "/login"} aria-label={user ? "Your account" : "Log in"} className="icon-btn"><FiUser /></Link>
        <Link to="/cart" aria-label={`Cart, ${count} items`} className="icon-btn bag"><FiShoppingBag />{count > 0 && <b>{count}</b>}</Link>
        <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}><span /><span /></button>
      </div>
    </header>
  );
}
