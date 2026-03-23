import React from "react";
import LabelNewImg from "../assets/images/label-new.jpg";
import LabelHotImg from "../assets/images/label-hot.jpg";

export default function SubMenu() {
  return (
    <div className="submenu megamenu megamenu-shop">
      <div className="row">
        <div className="col-md-4">
          <div className="kaycee-listitem style-01">
            <div className="listitem-inner">
              <h4 className="title">Shop Layouts </h4>
              <ul className="listitem-list">
                <li>
                  <a href="shop.html" target="_self">
                    Shop Grid{" "}
                  </a>
                </li>
                <li>
                  <a href="shop-list.html" target="_self">
                    <span className="image">
                      <img
                        src={LabelNewImg}
                        className="attachment-full size-full"
                        alt="img"
                      />
                    </span>
                    Shop List
                  </a>
                </li>
                <li>
                  <a href="shop.html" target="_self">
                    No Sidebar{" "}
                  </a>
                </li>
                <li>
                  <a href="shop-leftsidebar.html" target="_self">
                    Left Sidebar{" "}
                  </a>
                </li>
                <li>
                  <a href="shop-rightsidebar.html" target="_self">
                    Right Sidebar{" "}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="kaycee-listitem style-01">
            <div className="listitem-inner">
              <h4 className="title">Product Layouts </h4>
              <ul className="listitem-list">
                <li>
                  <a href="single-product.html" target="_self">
                    Vertical Thumbnails{" "}
                  </a>
                </li>
                <li>
                  <a href="single-product-policy.html" target="_self">
                    <span className="image">
                      <img
                        src={LabelNewImg}
                        className="attachment-full size-full"
                        alt="img"
                      />
                    </span>
                    Extra Sidebar
                  </a>
                </li>
                <li>
                  <a href="single-product-rightsidebar.html" target="_self">
                    Right Sidebar{" "}
                  </a>
                </li>
                <li>
                  <a href="single-product-leftsidebar.html" target="_self">
                    Left Sidebar{" "}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="kaycee-listitem style-01">
            <div className="listitem-inner">
              <h4 className="title">Product Extends </h4>
              <ul className="listitem-list">
                <li>
                  <a href="single-product-bundle.html" target="_self">
                    <span className="image">
                      <img
                        src={LabelNewImg}
                        className="attachment-full size-full"
                        alt="img"
                      />
                    </span>
                    Product Bundle
                  </a>
                </li>
                <li>
                  <a href="single-product-360deg.html" target="_self">
                    <span className="image">
                      <img
                        src={LabelHotImg}
                        className="attachment-full size-full"
                        alt="img"
                      />
                    </span>
                    Product 360 Deg{" "}
                  </a>
                </li>
                <li>
                  <a href="single-product-video.html" target="_self">
                    Video{" "}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="kaycee-listitem style-01">
            <div className="listitem-inner">
              <h4 className="title">Other Pages </h4>
              <ul className="listitem-list">
                <li>
                  <a href="cart.html">Cart </a>
                </li>
                <li>
                  <a href="wishlist.html" target="_self">
                    Wishlist{" "}
                  </a>
                </li>
                <li>
                  <a href="checkout.html" target="_self">
                    Checkout{" "}
                  </a>
                </li>
                <li>
                  <a href="order-tracking.html" target="_self">
                    Order Tracking{" "}
                  </a>
                </li>
                <li>
                  <a href="my-account.html" target="_self">
                    My Account{" "}
                  </a>
                </li>
                <li>
                  <a href="compare.html" target="_self">
                    Compare
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="kaycee-listitem style-01">
            <div className="listitem-inner">
              <h4 className="title">Product Types </h4>
              <ul className="listitem-list">
                <li>
                  <a href="single-product-simple.html" target="_self">
                    Simple{" "}
                  </a>
                </li>
                <li>
                  <a href="single-product.html" target="_self">
                    <span className="image">
                      <img
                        src={LabelHotImg}
                        className="attachment-full size-full"
                        alt="img"
                      />
                    </span>
                    Variable{" "}
                  </a>
                </li>
                <li>
                  <a href="single-product-external.html" target="_self">
                    External / Affiliate{" "}
                  </a>
                </li>
                <li>
                  <a href="single-product-group.html" target="_self">
                    Grouped{" "}
                  </a>
                </li>
                <li>
                  <a href="single-product-outofstock.html" target="_self">
                    Out Of Stock{" "}
                  </a>
                </li>
                <li>
                  <a href="single-product-onsale.html" target="_self">
                    On Sale{" "}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="kaycee-listitem style-01">
            <div className="listitem-inner">
              <h4 className="title">Other Account Page</h4>
              <ul className="listitem-list">
                <li>
                  <a href="dashboard.html" target="_self">
                    Dashboard
                  </a>
                </li>
                <li>
                  <a href="orders.html" target="_self">
                    Orders
                  </a>
                </li>
                <li>
                  <a href="downloads.html" target="_self">
                    Downloads{" "}
                  </a>
                </li>
                <li>
                  <a href="edit-address.html" target="_self">
                    Addresses
                  </a>
                </li>
                <li>
                  <a href="edit-account.html" target="_self">
                    Account details{" "}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
