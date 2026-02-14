"use client";

import React, { useState, useEffect } from "react";
import { getProducts, initializeData } from "@/utils/storage";
import ProductCard from "@/components/marketplace/ProductCard";
import CartDrawer from "@/components/marketplace/CartDrawer";
import Icon from "@/components/Icon";

// Fixed category filters as specified
const CATEGORY_FILTERS = ["All", "Food", "Toys", "Medicines", "Accessories"];

// Demo products with inStock for fallback when storage is empty
const DEMO_PRODUCTS = [
  { id: 1, name: "Premium Dog Food", category: "Food", price: 45.99, description: "Nutritious dry food for adult dogs.", inStock: true },
  { id: 2, name: "Cat Scratching Post", category: "Toys", price: 29.50, description: "Durable sisal post for healthy claws.", inStock: true },
  { id: 3, name: "Flea & Tick Shampoo", category: "Medicines", price: 15.99, description: "Gentle formula that removes pests.", inStock: true },
  { id: 4, name: "Interactive Ball Toy", category: "Toys", price: 12.99, description: "Keep your pet entertained for hours.", inStock: false },
  { id: 5, name: "Soft Pet Bed", category: "Accessories", price: 55.00, description: "Orthopedic memory foam bed.", inStock: true },
  { id: 6, name: "Bird Cage Feeder", category: "Accessories", price: 8.50, description: "Easy to clean plastic feeder.", inStock: true },
  { id: 7, name: "Dental Chews", category: "Food", price: 18.99, description: "Promotes dental health.", inStock: true },
  { id: 8, name: "Pet First Aid Kit", category: "Medicines", price: 24.99, description: "Essential supplies for emergencies.", inStock: false },
];

export default function MarketplacePage() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await initializeData();
      const allProducts = getProducts();
      const withStock = (allProducts.length > 0 ? allProducts : DEMO_PRODUCTS).map((p) => ({
        ...p,
        inStock: p.inStock !== undefined ? p.inStock : true,
      }));
      setProducts(withStock);
      setFilteredProducts(withStock);
      setLoading(false);
    };
    fetchData();
  }, []);

  useEffect(() => {
    let result = products;
    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }
    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      result = result.filter(
        (p) =>
          (p.name && p.name.toLowerCase().includes(lower)) ||
          (p.description && p.description.toLowerCase().includes(lower))
      );
    }
    setFilteredProducts(result);
  }, [searchTerm, selectedCategory, products]);

  const handleAddToCart = (product) => {
    if (!product.inStock) return;
    const productId = product.id;
    setCart((prev) => {
      const existing = prev.find((item) => String(item.id) === String(productId));
      if (existing) {
        return prev.map((item) =>
          String(item.id) === String(productId)
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`Added ${product.name} to cart`);
  };

  const handleRemoveFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => String(item.id) !== String(productId)));
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    setCart((prev) =>
      prev.map((item) =>
        String(item.id) === String(productId) ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleCheckout = () => {
    setCart([]);
    setIsCartOpen(false);
    showToast("Order placed successfully! Thank you.");
  };

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const cartCount = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      {toastMessage && (
        <div className="toast toast-top toast-center z-50 animate-fade-in">
          <div className="alert alert-success shadow-lg">
            <Icon name="CheckCircle" size={20} />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-base-content">Pet Care Marketplace</h1>
          <p className="text-base-content/60 mt-1">
            Browse premium products for your furry friends
          </p>
        </div>

        <button
          onClick={() => setIsCartOpen(true)}
          className="btn btn-ghost btn-circle btn-lg relative hover:bg-base-200 transition-colors"
          aria-label="Open cart"
        >
          <Icon name="ShoppingCart" size={24} />
          {cartCount > 0 && (
            <span className="badge badge-sm badge-primary absolute -top-1 -right-1 min-w-5 border-2 border-base-100">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {/* 2. Category Filters */}
      <div className="flex flex-wrap gap-2">
        {CATEGORY_FILTERS.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`btn btn-sm rounded-xl px-4 normal-case transition-all duration-200 ${
              selectedCategory === cat
                ? "btn-primary shadow-md shadow-primary/20"
                : "btn-ghost bg-base-200/50 hover:bg-base-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Search (optional, keep minimal) */}
      <div className="relative max-w-md">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40">
          <Icon name="Search" size={18} />
        </div>
        <input
          type="text"
          placeholder="Search products..."
          className="input input-bordered w-full pl-10 focus:outline-primary"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* 3. Product Grid - 2 cols mobile, 3-4 desktop */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div key={n} className="card bg-base-100 h-80 shadow-sm border border-base-200 animate-pulse">
              <div className="h-40 bg-base-200/50 w-full"></div>
              <div className="p-4 space-y-3">
                <div className="h-5 bg-base-200/50 rounded w-3/4"></div>
                <div className="h-4 bg-base-200/50 rounded w-1/3"></div>
                <div className="h-6 bg-base-200/50 rounded w-1/2"></div>
                <div className="pt-2 h-9 bg-base-200/50 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-base-100 rounded-3xl border border-dashed border-base-300">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-base-200 mb-4">
            <Icon name="SearchX" size={40} className="text-base-content/30" />
          </div>
          <h3 className="text-xl font-bold text-base-content">No products found</h3>
          <p className="text-base-content/60 mt-2 max-w-md mx-auto">
            We couldn't find any products matching your search. Try adjusting your filters or search term.
          </p>
          <button 
            onClick={() => {setSearchTerm(""); setSelectedCategory("All");}}
            className="btn btn-link text-primary mt-4"
          >
            Clear all filters
          </button>
        </div>
      )}

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemoveItem={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={handleCheckout}
      />
    </div>
  );
}