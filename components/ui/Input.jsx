"use client";

import React from "react";

/**
 * Reusable Input component wrapper around DaisyUI input styles.
 *
 * @param {string} label - Top label text
 * @param {string} error - Error message to display below input
 * @param {string} topLeftLabel - Optional label text for top-left (alt)
 * @param {string} topRightLabel - Optional label text for top-right (alt)
 * @param {string} bottomLeftLabel - Optional label text for bottom-left (alt)
 * @param {string} bottomRightLabel - Optional label text for bottom-right (alt)
 * @param {boolean} bordered - Adds border style (default: true)
 * @param {string} size - Input size: "lg", "md", "sm", "xs"
 * @param {string} className - Additional custom classes for the input element
 * @param {string} containerClassName - Additional custom classes for the container
 * @param {Object} props - Standard input attributes (value, onChange, placeholder, etc.)
 */
const Input = ({
  label,
  error,
  topLeftLabel,
  topRightLabel,
  bottomLeftLabel,
  bottomRightLabel,
  bordered = true,
  size = "md",
  className = "",
  containerClassName = "",
  type = "text",
  ...props
}) => {
  const sizeClasses = {
    lg: "input-lg",
    md: "input-md",
    sm: "input-sm",
    xs: "input-xs",
  };

  const selectedSize = sizeClasses[size] || "input-md";
  const borderClass = bordered ? "input-bordered" : "";
  const errorClass = error ? "input-error" : "";

  return (
    <div className={`form-control w-full ${containerClassName}`}>
      {/* Top Labels */}
      {(label || topLeftLabel || topRightLabel) && (
        <label className="label">
          {label && <span className="label-text font-medium">{label}</span>}
          {topLeftLabel && <span className="label-text-alt">{topLeftLabel}</span>}
          {topRightLabel && <span className="label-text-alt">{topRightLabel}</span>}
        </label>
      )}

      {/* Input Field */}
      <input
        type={type}
        className={`input ${borderClass} ${selectedSize} ${errorClass} w-full transition-all duration-200 focus:outline-offset-2 ${className}`}
        {...props}
      />

      {/* Bottom Labels & Error Message */}
      {(error || bottomLeftLabel || bottomRightLabel) && (
        <label className="label">
          {error && <span className="label-text-alt text-error font-medium">{error}</span>}
          {bottomLeftLabel && !error && (
            <span className="label-text-alt">{bottomLeftLabel}</span>
          )}
          {bottomRightLabel && (
            <span className="label-text-alt ml-auto">{bottomRightLabel}</span>
          )}
        </label>
      )}
    </div>
  );
};

export default Input;