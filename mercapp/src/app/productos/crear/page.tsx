"use client";
import { useState } from "react";

export default function CrearProductoPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    presentacion: "",
    categoria: "",
    precio: "",
    stock: "",
    descripcion: "",
    imagen: "",
  });

  const [mensaje, setMensaje] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMensaje("");

    try {
      const res = await fetch("/api/productos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Error al crear producto");

      setMensaje(" Producto creado exitosamente");
      setFormData({
        nombre: "",
        presentacion: "",
        categoria: "",
        precio: "",
        stock: "",
        descripcion: "",
        imagen: "",
      });
    } catch (error: any) {
      console.error(" Error:", error);
      setMensaje(" No se pudo crear el producto");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4 text-green-700">Admin - Productos</h1>
      <h2 className="text-lg font-semibold mb-2">Crear producto</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          name="nombre"
          placeholder="Nombre del producto"
          value={formData.nombre}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="presentacion"
          placeholder="Presentación (ej. 500ml, 2L, etc)"
          value={formData.presentacion}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="categoria"
          placeholder="Categoría (ej. bebidas, alimentos)"
          value={formData.categoria}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="number"
          name="precio"
          placeholder="Precio"
          value={formData.precio}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        <input
          type="number"
          name="stock"
          placeholder="Cantidad en stock"
          value={formData.stock}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        <textarea
          name="descripcion"
          placeholder="Descripción"
          value={formData.descripcion}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="imagen"
          placeholder="Ruta de la imagen (ej. /images/productos/suntea.jpg)"
          value={formData.imagen}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Crear producto
        </button>
      </form>

      {mensaje && (
        <p className={`mt-4 font-semibold ${mensaje.startsWith("OK!") ? "text-green-600" : "text-red-600"}`}>
          {mensaje}
        </p>
      )}
    </div>
  );
}