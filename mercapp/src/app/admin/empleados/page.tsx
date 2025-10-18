'use client';
import { useState } from 'react';

export default function CrearEmpleadoPage() {
  const [form, setForm] = useState({ nombre: '', correo: '', contrasena: '' });
  const [msg, setMsg] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/usuarios/empleado', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (res.ok) {
      setMsg('Empleado creado con éxito ');
      setForm({ nombre: '', correo: '', contrasena: '' });
    } else {
      setMsg(data.message || 'Error al crear empleado ');
    }
  }

  return (
    <div className="p-6 max-w-lg mx-auto bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-4 text-green-700">Registrar nuevo empleado</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          placeholder="Nombre"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
        <input
          placeholder="Correo"
          type="email"
          value={form.correo}
          onChange={(e) => setForm({ ...form, correo: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
        <input
          placeholder="Contraseña"
          type="password"
          value={form.contrasena}
          onChange={(e) => setForm({ ...form, contrasena: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          Crear empleado
        </button>
      </form>
      {msg && <p className="mt-3 text-center text-sm">{msg}</p>}
    </div>
  );
}