"use client";

import React, { useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/Icon";

const CartDrawer = ({ isOpen, onClose, cart, onRemoveItem, onUpdateQuantity, onCheckout }) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);
  const tax = subtotal * 0.05; // 5% tax
  const total = subtotal + tax;

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    onCheckout();
    setIsCheckingOut(false);
  };

  return (
    <div className={`fixed inset-0 z-50 overflow-hidden transition-opacity duration-300 ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
      {/* Backdrop */}
      <div 
        className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity ${isOpen ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
      ></div>

      {/* Drawer Content */}
      <div className={`absolute inset-y-0 right-0 max-w-md w-full bg-base-100 shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-base-200 bg-base-100">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg text-primary">
              <Icon name="ShoppingBag" size={24} />
            </div>
            <div>
              <h2 className="text-lg font-bold">Shopping Cart</h2>
              <p className="text-xs text-base-content/60">{cartCount} items selected</p>
            </div>
          </div>
          <button onClick={onClose} className="btn btn-ghost btn-circle btn-sm">
            <Icon name="X" size={20} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 opacity-60">
              <div className="w-20 h-20 bg-base-200 rounded-full flex items-center justify-center mb-4">
                <Icon name="ShoppingCart" size={40} className="text-base-content/30" />
              </div>
              <h3 className="font-semibold text-lg">Your cart is empty</h3>
              <p className="text-sm mt-2 max-w-xs">Looks like you haven't added any treats or toys for your pet yet!</p>
              <Button variant="ghost" className="mt-6" onClick={onClose}>
                Start Shopping
              </Button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4 p-3 bg-base-50 rounded-xl border border-base-200 group hover:border-primary/30 transition-colors">
                <div className="w-20 h-20 bg-base-200 rounded-lg overflow-hidden shrink-0">
                  <img 
                    src={item.image || `https://picsum.photos/seed/${item.id}/100/100`} 
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="font-semibold text-sm line-clamp-2">{item.name}</h4>
                    <button 
                      onClick={() => onRemoveItem(item.id)} 
                      className="text-base-content/40 hover:text-error transition-colors p-1"
                    >
                      <Icon name="Trash2" size={16} />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-3 bg-base-100 rounded-lg border border-base-200 px-2 py-1">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, Math.max(1, (item.quantity || 1) - 1))}
                        className="text-base-content/60 hover:text-primary disabled:opacity-30"
                        disabled={(item.quantity || 1) <= 1}
                      >
                        <Icon name="Minus" size={14} />
                      </button>
                      <span className="text-sm font-medium w-4 text-center">{item.quantity || 1}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, (item.quantity || 1) + 1)}
                        className="text-base-content/60 hover:text-primary"
                      >
                        <Icon name="Plus" size={14} />
                      </button>
                    </div>
                    <span className="font-bold text-primary">
                      ${((item.price || 0) * (item.quantity || 1)).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Checkout */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-base-200 bg-base-50/50">
            <div className="space-y-2 mb-4 text-sm">
              <div className="flex justify-between text-base-content/70">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base-content/70">
                <span>Tax (5%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-base-content pt-2 border-t border-base-200">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            
            <Button 
              fullWidth 
              variant="primary" 
              size="lg"
              className="shadow-lg shadow-primary/20"
              onClick={handleCheckout}
              isLoading={isCheckingOut}
            >
              Checkout Now
            </Button>
            <p className="text-xs text-center text-base-content/40 mt-3">
              Secure checkout powered by Stripe (Mock)
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;