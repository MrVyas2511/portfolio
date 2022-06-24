import React from "react";
import "../Button.css";
function Button2(props) {
  return (
    <div>
      <button class="raise">
        <img src={props.logo} /> {props.name}
      </button>
    </div>
  );
}

export default Button2;
