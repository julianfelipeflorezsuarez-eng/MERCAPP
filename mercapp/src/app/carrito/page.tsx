"use client";
import React, { useState } from "react";
import { useCart, Producto } from "src/context/CartContext";

export default function CarritoPage() {
  const { cart, clearCart, removeFromCart, updateQuantity, addToCart, getTotal } = useCart();
  const [mensaje, setMensaje] = useState<string | null>(null);
  const usuario =
    typeof window !== "undefined" ? localStorage.getItem("usuario") : null;
  const userData = usuario ? JSON.parse(usuario) : null;

  const total = getTotal();

  const showMessage = (m: string, ms = 3000) => {
    setMensaje(m);
    setTimeout(() => setMensaje(null), ms);
  };

  const handlePurchase = async () => {
    if (!userData) {
      showMessage("Debes iniciar sesión para comprar.");
      return;
    }
    if (cart.length === 0) {
      showMessage("El carrito está vacío.");
      return;
    }

    try {
      // Enviamos id y cantidades; el endpoint debe aceptar este formato
      const productosPayload = cart.map((it) => ({ id: it.id, cantidad: Number(it.cantidad || 1) }));

      const res = await fetch("/api/compras", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          usuario_id: userData.id,
          total,
          productos: productosPayload,
        }),
      });

      let data = null;
      try {
        data = await res.json();
      } catch (e) {
        // respuesta vacía o no JSON
        console.warn("Respuesta no JSON al comprar:", e);
      }

      if (!res.ok) {
        console.error("Error registrar compra:", data);
        showMessage("Error al registrar la compra.");
        return;
      }

      showMessage(`¡Gracias por tu compra, ${userData.nombre}!`, 4000);
      clearCart();
    } catch (error) {
      console.error("Error de conexión:", error);
      showMessage(" Error al conectar con el servidor.");
    }
  };

  // helpers para imagen -> si falla, mostramos imagen default
  const getImgSrc = (imagen?: string) => {
    if (!imagen) return "/images/productos/no-image.jpg";
    return imagen.startsWith("/") ? imagen : `/images/productos/${imagen}`;
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 bg-white p-6 shadow rounded relative">
      <h2 className="text-2xl font-bold mb-4 text-green-700">Tu Carrito</h2>

      {mensaje && (
        <div className="absolute top-3 left-1/2 transform -translate-x-1/2 bg-green-100 border border-green-600 text-green-800 px-4 py-2 rounded shadow-md z-20">
          {mensaje}
        </div>
      )}

      {cart.length === 0 ? (
        <p className="text-gray-600 text-center">No hay productos en el carrito.</p>
      ) : (
        <>
          <ul className="divide-y">
            {cart.map((item: Producto) => {
              const cantidad = Number(item.cantidad || 1);
              return (
                <li key={String(item.id)} className="py-4 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img
                      src={getImgSrc(item.imagen)}
                      alt={item.nombre}
                      width={64}
                      height={64}
                      className="rounded object-cover border"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "/images/productos/no-image.jpg";
                      }}
                    />
                    <div>
                      <p className="font-semibold">{item.nombre}</p>
                      <p className="text-sm text-gray-500">${Number(item.precio).toFixed(2)}</p>
                      <p className="text-xs text-gray-400">Subtotal: ${(Number(item.precio) * cantidad).toFixed(2)}</p>
                    </div>
                  </div>

                  {/* controles de cantidad y acciones */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border rounded">
                      <button
                        className="px-3 py-1 hover:bg-gray-100"
                        onClick={() => updateQuantity(item.id, Math.max(1, cantidad - 1))}
                      >
                        −
                      </button>
                      <div className="px-4">{cantidad}</div>
                      <button
                        className="px-3 py-1 hover:bg-gray-100"
                        onClick={() => updateQuantity(item.id, cantidad + 1)}
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Eliminar
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 flex justify-between items-center">
            <p className="text-lg font-semibold text-green-700">Total: ${total.toFixed(2)}</p>
            <div className="flex gap-3">
              <button
                onClick={clearCart}
                className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
              >
                Vaciar carrito
              </button>
              <button
                onClick={handlePurchase}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Comprar
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}