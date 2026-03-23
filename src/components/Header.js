import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { totalItems } = useCart();
  const navigate = useNavigate();

  return (
    <header className="rg-header">
      <div className="rg-logo">
        <Link to="/"><img src="/images/logo.png" alt="RameshGems" /></Link>
      </div>

      <nav>
        <ul className="rg-nav">
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/shop">Shop</NavLink></li>
          <li><a href="/about.html">About</a></li>
          <li><a href="/contact.html">Contact</a></li>
        </ul>
      </nav>

      <div className="rg-header-actions">
        <button className="rg-cart-btn" onClick={() => navigate("/cart")} title="Cart">
          🛍
          {totalItems > 0 && <span className="rg-cart-badge">{totalItems}</span>}
        </button>
      </div>
    </header>
  );
}
