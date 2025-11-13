import React, { useState } from "react";
import "./ColorButton.css"; 

function ColorButton() {
  const [isBlue, setIsBlue] = useState(true);

  const toggleColor = () => {
    setIsBlue(!isBlue);
  };

  return (
    <div className="button-container">
      <button
        className={isBlue ? "color-btn blue" : "color-btn red"}
        onClick={toggleColor}
      >
        Click me!
      </button>
    </div>
  );
}

export default ColorButton;
