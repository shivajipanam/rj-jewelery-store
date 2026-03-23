import React from "react";

function MenuItem(props) {
  const { title, dest } = props;
  return (
    <div>
      <a className="kaycee-menu-item-title" title={title} href={dest}>
        {title}
      </a>
    </div>
  );
}

export default MenuItem;
