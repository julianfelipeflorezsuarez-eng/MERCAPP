'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function UsuariosPage() {
  const router = useRouter();
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsuarios() {
      const res = await fetch('/api/usuarios');
      const data = await res.json();
      setUsuarios(data);
      setLoading(false);
    }
    fetchUsuarios();
  }, []);

  if (loading) return <p className="p-6">Cargando usuarios...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-green-700 mb-4">
        ⚙️ Gestión de Usuarios
      </h1>

      <button
        onClick={() => router.push('/admin/empleados')}
        className="bg-green-600 text-white px-4 py-2 rounded mb-6 hover:bg-green-700"
      >
        ➕ Crear nuevo empleado
      </button>

      {usuarios.length === 0 ? (
        <p>No hay usuarios registrados.</p>
      ) : (
        <table className="min-w-full bg-white border">
          <thead>
            <tr className="bg-green-600 text-white">
              <th className="p-2 border">ID</th>
              <th className="p-2 border">Nombre</th>
              <th className="p-2 border">Correo</th>
              <th className="p-2 border">Rol</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u) => (
              <tr key={u.id}>
                <td className="border p-2">{u.id}</td>
                <td className="border p-2">{u.nombre}</td>
                <td className="border p-2">{u.correo}</td>
                <td className="border p-2">{u.rol}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}