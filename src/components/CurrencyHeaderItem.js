import React from "react";

function CurrencyHeaderItem() {
  return (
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
  );
}

export default CurrencyHeaderItem;
