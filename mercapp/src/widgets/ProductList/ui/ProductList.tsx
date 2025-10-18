"use client";
import React, { useEffect, useState } from "react";
import { useCart } from "../../../context/CartContext";

// Tipo de producto (coincide con el del carrito)
type Product = {
  id: number;
  nombre: string;
  cantidad?: number; // ahora es number, no string
  descripcion?: string;
  precio: number;
  stock: number;
  categoria?: string;
  imagen?: string;
};

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  // 🔹 Cargar productos desde la API
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/productos");
        const data = await res.json();

        // Aseguramos que cantidad sea numérica
        const fixedData = data.map((item: any) => ({
          ...item,
          cantidad: Number(item.cantidad) || 1,
        }));

        setProducts(fixedData);
      } catch (err) {
        console.error("Error al cargar productos:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <p>Cargando productos...</p>;
  if (!products.length) return <p>No hay productos.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {products.map((p) => (
        <div
          key={p.id}
          className="border p-4 rounded shadow bg-white transition hover:shadow-lg"
        >
          {/* Imagen del producto */}
          {p.imagen && (
            <img
              src={
                p.imagen.startsWith("/")
                  ? p.imagen
                  : `/images/productos/${p.imagen}`
              }
              alt={p.nombre}
              className="w-full h-48 object-cover rounded mb-2"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "/images/productos/no-image.jpg";
              }}
            />
          )}

          <h3 className="font-bold text-lg text-gray-900">{p.nombre}</h3>
          <p className="text-sm text-gray-700">
            {p.categoria} • ${Number(p.precio).toFixed(2)}
          </p>
          {p.descripcion && (
            <p className="text-xs mt-1 text-gray-600">{p.descripcion}</p>
          )}
          <p className="text-xs mt-1 text-gray-500">Stock: {p.stock}</p>

          {/*  Botón para agregar al carrito */}
          <button
            onClick={() => addToCart({ ...p, cantidad: p.cantidad ?? 1 })}
            className="mt-3 bg-green-600 text-white px-3 py-2 rounded hover:bg-green-700 w-full transition"
          >
            Agregar al carrito
          </button>
        </div>
      ))}
    </div>
  );
}