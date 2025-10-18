"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function EmpleadoPage() {
  const [usuario, setUsuario] = useState<any>(null);
  const [productos, setProductos] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem("usuario");
    if (userData) {
      const parsed = JSON.parse(userData);
      setUsuario(parsed);

      // Si el usuario no es empleado, lo mandamos fuera
      if (parsed.rol !== "empleado" && parsed.rol !== "admin") {
        alert("Acceso denegado ");
        router.push("/");
      }
    } else {
      router.push("/login");
    }

    // 🔹 Cargar productos
    fetch("/api/productos")
      .then((res) => res.json())
      .then((data) => setProductos(data))
      .catch((err) => console.error("Error cargando productos:", err));
  }, [router]);

  if (!usuario) return <p className="text-center mt-10">Cargando...</p>;

  return (
    <div className="max-w-5xl mx-auto mt-8 bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold text-green-700 mb-4">
        Panel del Empleado 
      </h1>

      <p className="text-gray-600 mb-6">
        Bienvenido, <strong>{usuario.nombre}</strong>. Aquí puedes gestionar los
        productos del supermercado.
      </p>

      {/*  Botón para agregar nuevo producto */}
      <button
        onClick={() => router.push("/productos/crear")}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
         Agregar nuevo producto
      </button>

      {/*  Lista de productos */}
      <h2 className="text-xl font-semibold mt-8 mb-3 text-gray-800">
        Productos en Stock
      </h2>

      {productos.length === 0 ? (
        <p className="text-gray-500">No hay productos registrados.</p>
      ) : (
        <table className="w-full border mt-3">
          <thead className="bg-green-100">
            <tr>
              <th className="p-2 border">ID</th>
              <th className="p-2 border">Nombre</th>
              <th className="p-2 border">Precio</th>
              <th className="p-2 border">Stock</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.id} className="text-center">
                <td className="border p-2">{p.id}</td>
                <td className="border p-2">{p.nombre}</td>
                <td className="border p-2">${Number(p.precio).toFixed(2)}</td>
                <td className="border p-2">{p.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}