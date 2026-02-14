"use client";

import React from "react";

/**
 * Reusable Badge component wrapper around DaisyUI badge styles.
 *
 * @param {string} variant - "primary", "secondary", "accent", "ghost", "outline", "neutral", "info", "success", "warning", "error"
 * @param {string} size - "lg", "md", "sm", "xs"
 * @param {string} className - Additional classes
 * @param {React.ReactNode} children - Badge content
 * @param {Object} props - Additional attributes
 */
const Badge = ({
  variant = "neutral",
  size = "md",
  className = "",
  children,
  ...props
}) => {
  const variantClasses = {
    primary: "badge-primary",
    secondary: "badge-secondary",
    accent: "badge-accent",
    ghost: "badge-ghost",
    outline: "badge-outline",
    neutral: "badge-neutral",
    info: "badge-info",
    success: "badge-success",
    warning: "badge-warning",
    error: "badge-error",
  };

  const sizeClasses = {
    lg: "badge-lg",
    md: "badge-md",
    sm: "badge-sm",
    xs: "badge-xs",
  };

  const selectedVariant = variantClasses[variant] || "badge-neutral";
  const selectedSize = sizeClasses[size] || "badge-md";

  return (
    <div
      className={`badge ${selectedVariant} ${selectedSize} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Badge;