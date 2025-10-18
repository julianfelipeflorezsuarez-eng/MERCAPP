'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

type Usuario = {
  id: number;
  nombre: string;
  correo: string;
  rol: string;
};

export default function AdminPage() {
  const router = useRouter();
  const [usuario, setUsuario] = useState<any>(null);
  const [form, setForm] = useState({ nombre: '', correo: '', contrasena: '' });
  const [mensaje, setMensaje] = useState('');
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [cargandoUsuarios, setCargandoUsuarios] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem('usuario');
    if (data) {
      try {
        const user = JSON.parse(data);
        setUsuario(user);
        if (user.rol !== 'admin') {
          alert(' Acceso denegado. Solo el administrador puede entrar aquí.');
          router.push('/');
        }
      } catch (err) {
        console.error('Error leyendo usuario del localStorage:', err);
        router.push('/login');
      }
    } else {
      alert(' Debes iniciar sesión para acceder.');
      router.push('/login');
    }
  }, [router]);

  useEffect(() => {
    if (!usuario || usuario.rol !== 'admin') return;
    fetchUsuarios();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [usuario]);

  // ---------- FETCH USUARIOS: manejo robusto ----------
  const fetchUsuarios = async () => {
    setCargandoUsuarios(true);
    try {
      const res = await fetch('/api/usuarios/listar');
      // leer texto crudo siempre para evitar exception si viene HTML
      const text = await res.text();
      // si no es JSON válido, lo atrapamos
      try {
        const data = JSON.parse(text);
        if (res.ok) {
          setUsuarios(Array.isArray(data) ? data : []);
        } else {
          console.error('Error al listar usuarios (server):', data);
          setUsuarios([]);
          setMensaje(data?.message || 'Error al obtener usuarios');
        }
      } catch (parseErr) {
        console.error('Respuesta no-JSON en /api/usuarios/listar:', text);
        setUsuarios([]);
        setMensaje('Error: la API no devolvió JSON válido (ver consola).');
      }
    } catch (err) {
      console.error('Error fetch usuarios:', err);
      setUsuarios([]);
      setMensaje('Error de conexión al listar usuarios.');
    } finally {
      setCargandoUsuarios(false);
    }
  };

  // ---------- CREAR EMPLEADO: manejo robusto ----------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMensaje('');

    try {
      const res = await fetch('/api/usuarios/empleados', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const text = await res.text();
      try {
        const data = JSON.parse(text);
        if (res.ok) {
          setMensaje(' Empleado creado correctamente.');
          setForm({ nombre: '', correo: '', contrasena: '' });
          fetchUsuarios();
        } else {
          setMensaje(` Error: ${data?.message || 'No se pudo crear el empleado.'}`);
        }
      } catch (parseErr) {
        console.error('Respuesta no-JSON en /api/usuarios/empleados:', text);
        setMensaje(' Error del servidor (no devolvió JSON). Revisa la consola.');
      }
    } catch (error) {
      console.error('Error en frontend al crear empleado:', error);
      setMensaje(' Error de conexión con el servidor.');
    }
  };

  if (!usuario || usuario.rol !== 'admin') return null;

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-green-700 text-center"> Panel de Administración</h1>

        {/* Formulario */}
        <div className="p-6 bg-white rounded shadow">
          <h2 className="text-xl font-semibold mb-4">👨‍💼 Crear Nuevo Empleado</h2>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3">
            <input
              type="text"
              placeholder="Nombre completo"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              className="w-full border p-2 rounded"
              required
            />
            <input
              type="email"
              placeholder="Correo electrónico"
              value={form.correo}
              onChange={(e) => setForm({ ...form, correo: e.target.value })}
              className="w-full border p-2 rounded"
              required
            />
            <input
              type="password"
              placeholder="Contraseña"
              value={form.contrasena}
              onChange={(e) => setForm({ ...form, contrasena: e.target.value })}
              className="w-full border p-2 rounded"
              required
            />

            <div className="flex gap-3 mt-2">
              <button type="submit" className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700">
                Crear empleado
              </button>

              <button
                type="button"
                onClick={() => {
                  setForm({ nombre: '', correo: '', contrasena: '' });
                  setMensaje('');
                }}
                className="bg-gray-200 px-4 py-2 rounded"
              >
                Limpiar
              </button>
            </div>
          </form>

          {mensaje && <p className="mt-3 text-sm text-center">{mensaje}</p>}
        </div>

        {/* Tabla de usuarios */}
        <div className="p-6 bg-white rounded shadow">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Usuarios registrados</h2>
            <button onClick={fetchUsuarios} className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
              Refrescar
            </button>
          </div>

          {cargandoUsuarios ? (
            <p>Cargando usuarios...</p>
          ) : usuarios.length === 0 ? (
            <p>No hay usuarios registrados.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full table-auto border">
                <thead>
                  <tr className="bg-green-700 text-white">
                    <th className="p-2 border">ID</th>
                    <th className="p-2 border">Nombre</th>
                    <th className="p-2 border">Correo</th>
                    <th className="p-2 border">Rol</th>
                  </tr>
                </thead>
                <tbody>
                  {usuarios.map((u) => (
                    <tr key={u.id} className="odd:bg-gray-50">
                      <td className="p-2 border text-center">{u.id}</td>
                      <td className="p-2 border">{u.nombre}</td>
                      <td className="p-2 border">{u.correo}</td>
                      <td className="p-2 border capitalize text-center">{u.rol}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
