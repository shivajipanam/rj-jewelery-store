import React from "react";

function ProfileHeaderItem() {
  return (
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
  );
}

export default ProfileHeaderItem;
