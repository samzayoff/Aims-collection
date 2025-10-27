import React, { createContext, useContext, useEffect, useState } from 'react';

const CART_KEY = 'mini_ecom_cart_v1';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {}
  }, [cart]);

  const addToCart = (product) => {
    setCart(prev => {
      const found = prev.find(p => p.id === product.id);
      if (found) {
        return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + 1 } : p);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(p => p.id !== id));
  };

  const updateQuantity = (id, qty) => {
    if (qty <= 0) {
      setCart(prev => prev.filter(p => p.id !== id));
    } else {
      setCart(prev => prev.map(p => p.id === id ? { ...p, qty } : p));
    }
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((s, item) => s + item.qty, 0);
  const totalPrice = cart.reduce((s, item) => s + item.qty * item.price, 0);

  return (
    <CartContext.Provider value={{
      cart, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
