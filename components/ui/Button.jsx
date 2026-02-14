"use client";

import React from "react";

/**
 * Reusable Button component wrapper around DaisyUI button styles.
 *
 * @param {string} variant - The visual style: "primary", "secondary", "accent", "ghost", "link", "outline", "error", "success", "warning", "info", "neutral"
 * @param {string} size - The button size: "lg", "md", "sm", "xs"
 * @param {boolean} isLoading - Shows a loading spinner and disables the button
 * @param {boolean} disabled - Disables interaction
 * @param {boolean} fullWidth - Sets the button to 100% width
 * @param {string} className - Additional custom classes
 * @param {React.ReactNode} children - Button content
 * @param {Object} props - Additional standard button attributes (onClick, type, etc.)
 */
const Button = ({
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled = false,
  fullWidth = false,
  className = "",
  children,
  type = "button",
  ...props
}) => {
  // Map simple variant names to DaisyUI classes
  const variantClasses = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    accent: "btn-accent",
    ghost: "btn-ghost",
    link: "btn-link",
    outline: "btn-outline",
    error: "btn-error",
    success: "btn-success",
    warning: "btn-warning",
    info: "btn-info",
    neutral: "btn-neutral",
  };

  const sizeClasses = {
    lg: "btn-lg",
    md: "btn-md",
    sm: "btn-sm",
    xs: "btn-xs",
  };

  const baseClass = "btn transition-all duration-200";
  const selectedVariant = variantClasses[variant] || "btn-primary";
  const selectedSize = sizeClasses[size] || "btn-md";
  const widthClass = fullWidth ? "w-full" : "";
  const loadingClass = isLoading ? "cursor-wait" : "";

  return (
    <button
      type={type}
      className={`${baseClass} ${selectedVariant} ${selectedSize} ${widthClass} ${loadingClass} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <span className="loading loading-spinner loading-sm"></span>}
      {!isLoading && children}
    </button>
  );
};

export default Button;