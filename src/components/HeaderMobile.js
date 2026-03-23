import React from "react";

export default function HeaderMobile() {
  return (
    <div>
      <div className="header-mobile-left">
        <div className="block-menu-bar">
          <a className="menu-bar menu-toggle" href="#">
            <span></span>
            <span></span>
            <span></span>
          </a>
        </div>
        <div className="header-search kaycee-dropdown">
          <div className="header-search-inner" data-kaycee="kaycee-dropdown">
            <a href="#" className="link-dropdown block-link">
              <span className="flaticon-magnifying-glass-1"></span>
            </a>
          </div>
          <div className="block-search">
            <form
              role="search"
              method="get"
              className="form-search block-search-form kaycee-live-search-form"
            >
              <div className="form-content search-box results-search">
                <div className="inner">
                  <input
                    autocomplete="off"
                    className="searchfield txt-livesearch input"
                    name="s"
                    value=""
                    placeholder="Search here..."
                    type="text"
                  />
                </div>
              </div>
              <input name="post_type" value="product" type="hidden" />
              <input name="taxonomy" value="product_cat" type="hidden" />
              <div className="category">
                <select
                  title="product_cat"
                  name="product_cat"
                  id="112546160"
                  className="category-search-option"
                  tabindex="-1"
                  style={{ display: "none" }}
                >
                  <option value="0">All Categories</option>
                  <option className="level-0" value="light">
                    Earrings
                  </option>
                  <option className="level-0" value="chair">
                    Pendants
                  </option>
                  <option className="level-0" value="table">
                    Bangles
                  </option>
                  <option className="level-0" value="bed">
                    Finger Rings
                  </option>
                  <option className="level-0" value="new-arrivals">
                    New arrivals
                  </option>
                  <option className="level-0" value="lamp">
                    Chains
                  </option>
                  <option className="level-0" value="specials">
                    Neckwear
                  </option>
                  <option className="level-0" value="sofas">
                    Bracelets
                  </option>
                </select>
              </div>
              <button type="submit" className="btn-submit">
                <span className="flaticon-magnifying-glass-1"></span>
              </button>
            </form>
          </div>
        </div>
        <ul className="wpml-menu">
          <li className="menu-item kaycee-dropdown block-language">
            <a href="#" data-kaycee="kaycee-dropdown">
              <img src={EngImg} alt="en" width="18" height="12" />
              English
            </a>
            <span className="toggle-submenu"></span>
            <ul className="sub-menu">
              <li className="menu-item">
                <a href="#">
                  <img src={ItalianImg} alt="it" width="18" height="12" />
                  Italiano
                </a>
              </li>
            </ul>
          </li>
          <li className="menu-item">
            <div className="wcml-dropdown product wcml_currency_switcher">
              <ul>
                <li className="wcml-cs-active-currency">
                  <a className="wcml-cs-item-toggle">USD</a>
                  <ul className="wcml-cs-submenu">
                    <li>
                      <a>EUR</a>
                    </li>
                  </ul>
                </li>
              </ul>
            </div>
          </li>
        </ul>
      </div>
      <div className="header-mobile-mid">
        <div className="header-logo">
          <a href="index.html">
            <img alt="Kaycee" src={HeaderLogo} className="logo" />
          </a>
        </div>
      </div>
      <div className="header-mobile-right">
        <div className="header-control-inner">
          <div className="meta-dreaming">
            <div className="menu-item block-user block-dreaming kaycee-dropdown">
              <a className="block-link" href="my-account.html">
                <span className="flaticon-profile"></span>
              </a>
              <ul className="sub-menu">
                <li className="menu-item kaycee-MyAccount-navigation-link kaycee-MyAccount-navigation-link--dashboard is-active">
                  <a href="#">Dashboard</a>
                </li>
                <li className="menu-item kaycee-MyAccount-navigation-link kaycee-MyAccount-navigation-link--orders">
                  <a href="#">Orders</a>
                </li>
                <li className="menu-item kaycee-MyAccount-navigation-link kaycee-MyAccount-navigation-link--downloads">
                  <a href="#">Downloads</a>
                </li>
                <li className="menu-item kaycee-MyAccount-navigation-link kaycee-MyAccount-navigation-link--edit-address">
                  <a href="#">Addresses</a>
                </li>
                <li className="menu-item kaycee-MyAccount-navigation-link kaycee-MyAccount-navigation-link--edit-account">
                  <a href="#">Account details</a>
                </li>
                <li className="menu-item kaycee-MyAccount-navigation-link kaycee-MyAccount-navigation-link--customer-logout">
                  <a href="#">Logout</a>
                </li>
              </ul>
            </div>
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
                    Your Cart<span className="minicart-number-items">3</span>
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
                    <a
                      href="checkout.html"
                      className="button checkout kaycee-forward"
                    >
                      Checkout
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
