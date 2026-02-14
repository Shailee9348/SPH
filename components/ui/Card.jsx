"use client";

import React from "react";

/**
 * Reusable Card component wrapper around DaisyUI card styles.
 *
 * @param {string} title - The card title
 * @param {React.ReactNode} actions - Action buttons/elements to display at bottom
 * @param {React.ReactNode} children - Main content
 * @param {string} className - Additional classes for the card container
 * @param {string} bodyClassName - Additional classes for the card body
 * @param {string} variant - "base", "bordered", "compact", "side" (image side)
 * @param {boolean} glass - Applies glassmorphism effect
 * @param {string} image - URL for an image at the top (or side)
 * @param {string} imageAlt - Alt text for image
 */
const Card = ({
  title,
  actions,
  children,
  className = "",
  bodyClassName = "",
  variant = "base",
  glass = false,
  image,
  imageAlt = "Card Image",
  ...props
}) => {
  const variantClasses = {
    base: "bg-base-100 shadow-xl",
    bordered: "card-bordered border-base-300 bg-base-100",
    compact: "card-compact bg-base-100 shadow-xl",
    side: "card-side bg-base-100 shadow-xl", // Useful for horizontal cards
  };

  const glassClass = glass ? "glass" : "";
  const selectedVariant = variantClasses[variant] || variantClasses.base;

  return (
    <div className={`card ${selectedVariant} ${glassClass} ${className}`} {...props}>
      {image && (
        <figure>
          <img src={image} alt={imageAlt} className="w-full object-cover" />
        </figure>
      )}
      <div className={`card-body ${bodyClassName}`}>
        {title && <h2 className="card-title">{title}</h2>}
        
        {children}

        {actions && <div className="card-actions justify-end mt-4">{actions}</div>}
      </div>
    </div>
  );
};

export default Card;