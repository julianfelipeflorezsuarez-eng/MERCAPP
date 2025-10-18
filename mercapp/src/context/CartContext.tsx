"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

export type Producto = {
  id: number | string;
  nombre: string;
  precio: number | string;
  cantidad?: number; // aquí cantidad como number
  imagen?: string;
  [key: string]: any;
};

type CartContextType = {
  cart: Producto[];
  addToCart: (p: Producto, qty?: number) => void;
  removeFromCart: (id: number | string) => void;
  updateQuantity: (id: number | string, cantidad: number) => void;
  clearCart: () => void;
  getTotal: () => number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Producto[]>([]);

  // carga inicial desde localStorage
  useEffect(() => {
    try {
      const saved = typeof window !== "undefined" ? localStorage.getItem("cart") : null;
      if (saved) setCart(JSON.parse(saved));
    } catch (e) {
      console.error("Error leyendo carrito desde localStorage:", e);
    }
  }, []);

  // persistir cart
  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch (e) {
      console.error("Error guardando carrito:", e);
    }
  }, [cart]);

  const addToCart = (producto: Producto, qty = 1) => {
    setCart((prev) => {
      const index = prev.findIndex((p) => String(p.id) === String(producto.id));
      if (index === -1) {
        return [...prev, { ...producto, cantidad: qty }];
      } else {
        // sumar cantidades
        const copy = [...prev];
        const current = Number(copy[index].cantidad || 0) + qty;
        copy[index] = { ...copy[index], cantidad: current };
        return copy;
      }
    });
  };

  const removeFromCart = (id: number | string) => {
    setCart((prev) => prev.filter((p) => String(p.id) !== String(id)));
  };

  const updateQuantity = (id: number | string, cantidad: number) => {
    if (cantidad <= 0) {
      // si llega 0 o menos, eliminamos
      removeFromCart(id);
      return;
    }
    setCart((prev) =>
      prev.map((p) => (String(p.id) === String(id) ? { ...p, cantidad } : p))
    );
  };

  const clearCart = () => setCart([]);

  const getTotal = () =>
    cart.reduce((s, it) => s + (Number(it.precio) || 0) * (Number(it.cantidad) || 1), 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, getTotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
}