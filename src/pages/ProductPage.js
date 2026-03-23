import { useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { getProduct, PRODUCTS, formatPrice } from "../data/products";
import { useCart } from "../context/CartContext";
import Toast from "../components/Toast";
import ProductCard from "../components/ProductCard";

export default function ProductPage() {
  const { id } = useParams();
  const product = getProduct(id);
  const { addToCart } = useCart();
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState(null);
  const hideToast = useCallback(() => setToast(null), []);

  if (!product) {
    return (
      <div className="rg-empty">
        <h4>Product not found</h4>
        <Link to="/shop" className="btn-gold mt-3">Back to Shop</Link>
      </div>
    );
  }

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    setToast(`${product.name} added to cart`);
  };

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return (
    <>
      <section className="rg-detail-section">
        <div className="container">
          <nav style={{ fontSize: "0.82rem", color: "#999", marginBottom: "24px" }}>
            <Link to="/" style={{ color: "#999" }}>Home</Link>
            {" / "}
            <Link to="/shop" style={{ color: "#999" }}>Shop</Link>
            {" / "}
            <span style={{ color: "#1a1a1a" }}>{product.name}</span>
          </nav>

          <div className="row g-5">
            <div className="col-md-6">
              <img src={product.images[activeImg]} alt={product.name} className="rg-main-img" />
              {product.images.length > 1 && (
                <div className="rg-thumb-grid">
                  {product.images.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt=""
                      className={`rg-thumb ${activeImg === i ? "active" : ""}`}
                      onClick={() => setActiveImg(i)}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="col-md-6">
              {product.badge && (
                <span
                  className={`rg-badge mb-3 ${product.badge === "Sale" ? "sale" : ""}`}
                  style={{ position: "static", display: "inline-block" }}
                >
                  {product.badge}
                </span>
              )}
              <h1 style={{ fontFamily: "Raleway, sans-serif", fontSize: "1.8rem", marginBottom: "12px" }}>
                {product.name}
              </h1>
              <div className="rg-product-price mb-3" style={{ fontSize: "1.3rem" }}>
                <span className="rg-price-current">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <span className="rg-price-original ms-2">{formatPrice(product.originalPrice)}</span>
                )}
              </div>
              <p style={{ color: "#555", lineHeight: 1.8 }}>{product.description}</p>

              <div className="rg-detail-meta">
                <span><strong>Material:</strong> {product.material}</span>
                <span><strong>Stone:</strong> {product.stone}</span>
                <span>
                  <strong>Availability:</strong>{" "}
                  {product.inStock ? "✓ In Stock" : "Out of Stock"}
                </span>
              </div>

              <div className="rg-qty-row">
                <button className="rg-qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <span className="rg-qty-val">{qty}</span>
                <button className="rg-qty-btn" onClick={() => setQty(qty + 1)}>+</button>
              </div>

              <button
                className="btn-gold w-100 mb-3"
                onClick={handleAdd}
                disabled={!product.inStock}
              >
                {product.inStock ? "Add to Cart" : "Out of Stock"}
              </button>
              <Link
                to="/cart"
                className="btn-outline-gold w-100 text-center"
                style={{ display: "block" }}
              >
                View Cart
              </Link>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="rg-section" style={{ background: "#faf8f3" }}>
          <div className="container">
            <div className="rg-section-title">
              <h2>You May Also Like</h2>
              <div className="gold-line"></div>
            </div>
            <div className="row g-4">
              {related.map((p) => (
                <div key={p.id} className="col-6 col-md-3">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {toast && <Toast message={toast} onDone={hideToast} />}
    </>
  );
}
