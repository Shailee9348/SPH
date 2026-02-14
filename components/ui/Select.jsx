"use client";

import React from "react";

/**
 * Reusable Select component wrapper around DaisyUI select styles.
 *
 * @param {string} label - Top label text
 * @param {string} error - Error message
 * @param {Array} options - Array of options: [{ value: '1', label: 'Option 1' }] or strings ['Option 1']
 * @param {string} placeholder - Placeholder text (disabled option at top)
 * @param {boolean} bordered - Adds border style (default: true)
 * @param {string} size - Size: "lg", "md", "sm", "xs"
 * @param {string} className - Additional classes for select element
 * @param {string} containerClassName - Additional classes for container
 * @param {Object} props - Standard select attributes
 */
const Select = ({
  label,
  error,
  options = [],
  placeholder = "Select an option",
  bordered = true,
  size = "md",
  className = "",
  containerClassName = "",
  ...props
}) => {
  const sizeClasses = {
    lg: "select-lg",
    md: "select-md",
    sm: "select-sm",
    xs: "select-xs",
  };

  const selectedSize = sizeClasses[size] || "select-md";
  const borderClass = bordered ? "select-bordered" : "";
  const errorClass = error ? "select-error" : "";

  return (
    <div className={`form-control w-full ${containerClassName}`}>
      {label && (
        <label className="label">
          <span className="label-text font-medium">{label}</span>
        </label>
      )}
      
      <select
        className={`select ${borderClass} ${selectedSize} ${errorClass} w-full ${className}`}
        {...props}
      >
        <option disabled value="">
          {placeholder}
        </option>
        
        {options.map((opt, index) => {
          // Handle both object {value, label} and simple string formats
          const value = typeof opt === "object" ? opt.value : opt;
          const displayLabel = typeof opt === "object" ? opt.label : opt;
          
          return (
            <option key={index} value={value}>
              {displayLabel}
            </option>
          );
        })}
      </select>

      {error && (
        <label className="label">
          <span className="label-text-alt text-error font-medium">{error}</span>
        </label>
      )}
    </div>
  );
};

export default Select;