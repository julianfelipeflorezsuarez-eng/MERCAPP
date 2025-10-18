"use client";
import { useEffect, useState } from "react";

export default function ProductosAdmin() {
  const [productos, setProductos] = useState<any[]>([]);
  const [editando, setEditando] = useState<any | null>(null);
  const [form, setForm] = useState({ nombre: "", precio: "", stock: "" });

  useEffect(() => {
    fetchProductos();
  }, []);

  const fetchProductos = async () => {
    const res = await fetch("/api/productos");
    const data = await res.json();
    setProductos(data);
  };

  // 🔹 Eliminar producto
  const eliminarProducto = async (id: number) => {
    if (!confirm("¿Seguro que deseas eliminar este producto?")) return;
    const res = await fetch("/api/productos", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      alert("Producto eliminado correctamente ");
      fetchProductos();
    } else {
      alert("Error al eliminar producto ");
    }
  };

  // 🔹 Guardar edición
  const guardarEdicion = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/productos", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, id: editando.id }),
    });
    if (res.ok) {
      alert("Producto actualizado ");
      setEditando(null);
      fetchProductos();
    } else {
      alert("Error al actualizar producto ");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-green-700 mb-4">Administrar Productos</h1>

      {/*  Tabla de productos */}
      <table className="w-full border border-gray-300 rounded">
        <thead className="bg-green-700 text-white">
          <tr>
            <th className="p-2">ID</th>
            <th className="p-2">Nombre</th>
            <th className="p-2">Precio</th>
            <th className="p-2">Stock</th>
            <th className="p-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((p) => (
            <tr key={p.id} className="border-t text-center">
              <td>{p.id}</td>
              <td>{p.nombre}</td>
              <td>${p.precio}</td>
              <td>{p.stock}</td>
              <td className="space-x-2">
                <button
                  onClick={() => {
                    setEditando(p);
                    setForm({ nombre: p.nombre, precio: p.precio, stock: p.stock });
                  }}
                  className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                >
                  Editar
                </button>
                <button
                  onClick={() => eliminarProducto(p.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Formulario de edición */}
      {editando && (
        <form onSubmit={guardarEdicion} className="mt-6 p-4 bg-gray-100 rounded shadow space-y-3">
          <h2 className="text-lg font-semibold text-green-700">Editar Producto</h2>
          <input
            value={form.nombre}
            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            placeholder="Nombre"
            className="w-full border p-2 rounded"
            required
          />
          <input
            type="number"
            value={form.precio}
            onChange={(e) => setForm({ ...form, precio: e.target.value })}
            placeholder="Precio"
            className="w-full border p-2 rounded"
            required
          />
          <input
            type="number"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
            placeholder="Stock"
            className="w-full border p-2 rounded"
            required
          />
          <div className="flex gap-3">
            <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
              Guardar cambios
            </button>
            <button
              type="button"
              onClick={() => setEditando(null)}
              className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
            >
              Cancelar
            </button>
          </div>
        </form>
      )}
    </div>
  );
}