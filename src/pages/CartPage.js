import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";

export default function CartPage() {
  const { items, removeFromCart, updateQty, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="rg-empty">
        <h4>Your cart is empty</h4>
        <p>Discover our handcrafted jewellery collection.</p>
        <Link to="/shop" className="btn-gold mt-3">Shop Now</Link>
      </div>
    );
  }

  const shipping = totalPrice >= 5000 ? 0 : 299;
  const total = totalPrice + shipping;

  return (
    <section className="rg-cart-section">
      <div className="container">
        <h2 style={{ fontFamily: "Raleway, sans-serif", marginBottom: "32px" }}>Your Cart</h2>
        <div className="row g-5">
          <div className="col-lg-8">
            {items.map((item) => (
              <div key={item.id} className="rg-cart-item">
                <Link to={`/product/${item.id}`}>
                  <img src={item.images[0]} alt={item.name} />
                </Link>
                <div className="rg-cart-item-info">
                  <div className="rg-cart-item-name">{item.name}</div>
                  <div className="rg-cart-item-price">{formatPrice(item.price)}</div>
                  <div className="rg-qty-row mt-2" style={{ gap: "8px" }}>
                    <button className="rg-qty-btn" onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                    <span className="rg-qty-val">{item.qty}</span>
                    <button className="rg-qty-btn" onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 700, color: "#8a6a1a", marginBottom: 8 }}>
                    {formatPrice(item.price * item.qty)}
                  </div>
                  <button className="rg-remove-btn" onClick={() => removeFromCart(item.id)}>✕</button>
                </div>
              </div>
            ))}
          </div>

          <div className="col-lg-4">
            <div className="rg-cart-summary">
              <h5>Order Summary</h5>
              <div className="rg-summary-row">
                <span>Subtotal</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="rg-summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
              </div>
              {shipping > 0 && (
                <p style={{ fontSize: "0.78rem", color: "#999", marginTop: "6px" }}>
                  Free shipping on orders above ₹5,000
                </p>
              )}
              <div className="rg-summary-total">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <button className="btn-gold w-100 mt-4">Proceed to Checkout</button>
              <Link
                to="/shop"
                className="btn-outline-gold w-100 text-center mt-3"
                style={{ display: "block" }}
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
