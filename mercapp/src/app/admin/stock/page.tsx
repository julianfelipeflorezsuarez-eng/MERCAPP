'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function StockPage() {
  const router = useRouter();
  const [productos, setProductos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProductos() {
      const res = await fetch('/api/productos');
      const data = await res.json();
      setProductos(data);
      setLoading(false);
    }
    fetchProductos();
  }, []);

  if (loading) return <p className="p-6">Cargando productos...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-green-700 mb-4">
         Gestión de Stock
      </h1>

      <button
        onClick={() => router.push('/admin/productos')}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-6 hover:bg-blue-700"
      >
         Agregar nuevo producto
      </button>

      {productos.length === 0 ? (
        <p>No hay productos disponibles.</p>
      ) : (
        <table className="min-w-full bg-white border">
          <thead>
            <tr className="bg-green-600 text-white">
              <th className="p-2 border">ID</th>
              <th className="p-2 border">Nombre</th>
              <th className="p-2 border">Precio</th>
              <th className="p-2 border">Stock</th>
              <th className="p-2 border">Categoría</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.id}>
                <td className="border p-2">{p.id}</td>
                <td className="border p-2">{p.nombre}</td>
                <td className="border p-2">${p.precio}</td>
                <td className="border p-2">{p.stock}</td>
                <td className="border p-2">{p.categoria}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}