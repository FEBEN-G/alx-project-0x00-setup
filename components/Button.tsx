import React from "react";
import { ButtonProps } from "../interfaces/ButtonProps";

const Button: React.FC<ButtonProps> = ({ label, onClick, type = "button" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition"
    >
      {label}
    </button>
  );
};

export default Button;
