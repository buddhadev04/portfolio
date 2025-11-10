"use client";

import React from "react";

const AnimatedHamburger = ({ isOpen, onClick }) => {
  return (
    <button
      className="animated-hamburger menu__button nav_ac"
      onClick={onClick}
      aria-label={isOpen ? "Close menu" : "Open menu"}
    >
      <div className="hamburger-box">
        <div className={`hamburger-inner ${isOpen ? "is-active" : ""}`}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </button>
  );
};

export default AnimatedHamburger;