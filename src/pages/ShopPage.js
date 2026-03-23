import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import CategoryFilter from "../components/CategoryFilter";
import { getByCategory } from "../data/products";

export default function ShopPage() {
  const [params, setParams] = useSearchParams();
  const [category, setCategory] = useState(params.get("cat") || "all");

  useEffect(() => {
    setCategory(params.get("cat") || "all");
  }, [params]);

  const handleCategory = (cat) => {
    setCategory(cat);
    setParams(cat === "all" ? {} : { cat });
  };

  const products = getByCategory(category);

  return (
    <section className="rg-section">
      <div className="container">
        <div className="rg-section-title">
          <h2>Our Collection</h2>
          <p>Handcrafted fine jewellery</p>
          <div className="gold-line"></div>
        </div>
        <CategoryFilter active={category} onChange={handleCategory} />
        {products.length === 0 ? (
          <div className="rg-empty">
            <h4>No products in this category yet</h4>
            <p>Check back soon — new pieces added regularly.</p>
          </div>
        ) : (
          <div className="row g-4">
            {products.map((p) => (
              <div key={p.id} className="col-6 col-md-4 col-lg-3">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
