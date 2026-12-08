import { Link } from "react-router-dom";
import { FaInstagram, FaPinterestP, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer>
      <div className="fgrid">
        <div>
          <Link className="logo" to="/" style={{ fontSize: "2rem" }}>Maison <em>Doré</em></Link>
          <p style={{ marginTop: "1rem", maxWidth: "18rem" }}>Luxury pastry, baked slowly and sold the same morning.</p>
        </div>
        <div><h4>Explore</h4><Link to="/about">About</Link><Link to="/collections">Collections</Link><Link to="/services">Services</Link><Link to="/gallery">Gallery</Link><Link to="/shop">Shop</Link></div>
        <div><h4>Visit</h4><p>12 Rue Dorée, Old Town</p><p>Daily, 7am to 7pm</p><a href="mailto:hello@maisondore.example">hello@maisondore.example</a><a href="tel:+910000000000">+91 00000 00000</a></div>
        <div><h4>Follow</h4>
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /> Instagram</a>
          <a href="https://www.pinterest.com" target="_blank" rel="noopener noreferrer"><FaPinterestP /> Pinterest</a>
          <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer"><FaTiktok /> TikTok</a></div>
      </div>
      <p className="fine">&copy; {new Date().getFullYear()} Maison Doré. Address, phone and email are placeholders.</p>
    </footer>
  );
}
