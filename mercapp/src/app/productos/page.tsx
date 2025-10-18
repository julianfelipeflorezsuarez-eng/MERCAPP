"use client";
import { useState, useEffect } from "react";
import { useCart } from "src/context/CartContext";
import Image from "next/image";

type Producto = {
  id: number;
  nombre: string;
  precio: number | string;
  stock: number;
  imagen?: string;
};

export default function ProductosPage() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchProductos() {
      try {
        const res = await fetch("/api/productos");
        if (!res.ok) throw new Error("Error al obtener productos");
        const data = await res.json();
        setProductos(data);
      } catch (error) {
        console.error("Error al cargar productos:", error);
      }
    }

    fetchProductos();
  }, []);

  const handleAddToCart = (producto: Producto) => {
    addToCart({
      ...producto,
      cantidad: 1,
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-green-700 mb-4">Productos</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {productos.map((p: Producto) => (
          <div
            key={p.id}
            className="border rounded-lg p-4 shadow hover:shadow-lg transition-shadow duration-300 bg-white"
          >
            {p.imagen && (
              <div className="w-full h-40 relative mb-3">
                <Image
                  src={p.imagen}
                  alt={p.nombre}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-md"
                />
              </div>
            )}

            <p className="font-semibold text-gray-800">{p.nombre}</p>
            <p className="text-gray-600">
              Precio: ${Number(p.precio).toFixed(2)}
            </p>
            <p className="text-gray-500 text-sm mb-3">Stock: {p.stock}</p>

            <button
              onClick={() => handleAddToCart(p)}
              disabled={p.stock <= 0}
              className={`w-full py-2 rounded-md transition-colors ${
                p.stock > 0
                  ? "bg-green-600 text-white hover:bg-green-700"
                  : "bg-gray-400 text-gray-700 cursor-not-allowed"
              }`}
            >
              {p.stock > 0 ? "Agregar al carrito " : "Sin stock"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}