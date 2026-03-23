import React from "react";
import EngImg from "../assets/images/en.png";
import ItalianImg from "../assets/images/en.png";

function LanguageHeaderItem() {
  return (
    <div class="menu-item kaycee-dropdown block-language">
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
    </div>
  );
}

export default LanguageHeaderItem;
