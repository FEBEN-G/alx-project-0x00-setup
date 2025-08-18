import React from "react";
import { ButtonProps } from "@/interfaces";

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-3 py-1 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

const Button: React.FC<ButtonProps> = ({
  title,
  size = "md",
  rounded = "rounded-md",
  className = "",
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className={[
        "bg-blue-600 text-white hover:bg-blue-700 transition",
        sizeClasses[size],
        rounded,
        className,
      ].join(" ")}
    >
      {title}
    </button>
  );
};

export default Button;
