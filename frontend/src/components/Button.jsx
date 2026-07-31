import React from 'react'
import './style/button.css'
export const Button = ({ children, textOnly, ...props }) => {
  return (
    <button
      {...props}
      className={`crt-btn ${textOnly ? "text-only" : ""}`}
    >
      {children}
    </button>
  );
};
