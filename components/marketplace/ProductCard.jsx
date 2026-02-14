"use client";

import React from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Icon from "@/components/Icon";

const ProductCard = ({ product, onAddToCart }) => {
  const imageUrl = product.image || `https://picsum.photos/seed/${product.id}/300/200`;
  const inStock = product.inStock !== false;

  return (
    <Card
      className="h-full bg-base-100 hover:shadow-xl hover:border-primary/20 transition-all duration-300 group overflow-hidden border border-base-200"
      bodyClassName="p-4 flex flex-col h-full"
    >
      <figure className="relative h-40 -mx-4 -mt-4 mb-3 overflow-hidden bg-base-200">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.discount > 0 && (
          <div className="absolute top-2 right-2 badge badge-error badge-sm font-bold shadow-sm">
            -{product.discount}% OFF
          </div>
        )}
        <div className="absolute top-2 left-2">
          <Badge variant={inStock ? "success" : "error"} size="sm">
            {inStock ? "In Stock" : "Out of Stock"}
          </Badge>
        </div>
      </figure>

      <div className="flex-1 flex flex-col min-h-0">
        <h3 className="font-bold text-base text-base-content line-clamp-2 mb-1" title={product.name}>
          {product.name}
        </h3>
        <Badge variant="outline" size="sm" className="w-fit mb-2">
          {product.category || "Pet Care"}
        </Badge>
        <p className="text-sm text-base-content/60 line-clamp-2 mb-3 flex-1">
          {product.description || "High-quality product for your beloved pet."}
        </p>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-base-200 mt-auto gap-2">
        <div>
          <span className="text-lg font-bold text-primary">
            ${parseFloat(product.price).toFixed(2)}
          </span>
        </div>
        <Button
          variant="primary"
          size="sm"
          className="gap-1.5 shadow-md shadow-primary/20 hover:shadow-primary/30 shrink-0"
          onClick={() => onAddToCart(product)}
          disabled={!inStock}
        >
          <Icon name="ShoppingCart" size={16} />
          Add to Cart
        </Button>
      </div>
    </Card>
  );
};

export default ProductCard;