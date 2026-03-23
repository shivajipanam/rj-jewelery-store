import React from "react";

export default function CartHeaderItem() {
  return (
    <div className="block-minicart block-dreaming kaycee-mini-cart kaycee-dropdown">
      <div
        className="shopcart-dropdown block-cart-link"
        data-kaycee="kaycee-dropdown"
      >
        <a className="block-link link-dropdown" href="cart.html">
          <span className="flaticon-shopping-bag-1"></span>
          <span className="count">3</span>
        </a>
      </div>
      <div className="widget kaycee widget_shopping_cart">
        <div className="widget_shopping_cart_content">
          <h3 className="minicart-title">
            Your Cart
            <span className="minicart-number-items">3</span>
          </h3>
          <ul className="kaycee-mini-cart cart_list product_list_widget">
            <li className="kaycee-mini-cart-item mini_cart_item">
              <a href="#" className="remove remove_from_cart_button">
                ×
              </a>
              <a href="#">
                <img
                  src="assets/images/apro134-1-600x778.jpg"
                  className="attachment-kaycee_thumbnail size-kaycee_thumbnail"
                  alt="img"
                  width="600"
                  height="778"
                />
                T-shirt with skirt – Pink&nbsp;
              </a>
              <span className="quantity">
                1 ×{" "}
                <span className="kaycee-Price-amount amount">
                  <span className="kaycee-Price-currencySymbol">$</span>
                  150.00
                </span>
              </span>
            </li>
            <li className="kaycee-mini-cart-item mini_cart_item">
              <a href="#" className="remove remove_from_cart_button">
                ×
              </a>
              <a href="#">
                <img
                  src="assets/images/apro1113-600x778.jpg"
                  className="attachment-kaycee_thumbnail size-kaycee_thumbnail"
                  alt="img"
                  width="600"
                  height="778"
                />
                Ethereal Earrings&nbsp;
              </a>
              <span className="quantity">
                1 ×{" "}
                <span className="kaycee-Price-amount amount">
                  <span className="kaycee-Price-currencySymbol">$</span>
                  129.00
                </span>
              </span>
            </li>
            <li className="kaycee-mini-cart-item mini_cart_item">
              <a href="#" className="remove remove_from_cart_button">
                ×
              </a>
              <a href="#">
                <img
                  src="assets/images/apro201-1-600x778.jpg"
                  className="attachment-kaycee_thumbnail size-kaycee_thumbnail"
                  alt="img"
                  width="600"
                  height="778"
                />
                Riona Pearl&nbsp;
              </a>
              <span className="quantity">
                1 ×{" "}
                <span className="kaycee-Price-amount amount">
                  <span className="kaycee-Price-currencySymbol">$</span>
                  139.00
                </span>
              </span>
            </li>
          </ul>
          <p className="kaycee-mini-cart__total total">
            <strong>Subtotal:</strong>
            <span className="kaycee-Price-amount amount">
              <span className="kaycee-Price-currencySymbol">$</span>
              418.00
            </span>
          </p>
          <p className="kaycee-mini-cart__buttons buttons">
            <a href="cart.html" className="button kaycee-forward">
              Viewcart
            </a>
            <a href="checkout.html" className="button checkout kaycee-forward">
              Checkout
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
