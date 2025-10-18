// src/features/product/create-form/ui/ProductForm.tsx
'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ProductForm() {
  const router = useRouter();
  const [form, setForm] = useState({ nombre: '', cantidad: '', descripcion: '', precio: '', stock: '', categoria: '', imagen: '' });
  const [msg, setMsg] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const body = {
      nombre: form.nombre,
      cantidad: form.cantidad,
      descripcion: form.descripcion,
      precio: parseFloat(form.precio || '0'),
      stock: parseInt(form.stock || '0', 10),
      categoria: form.categoria,
      imagen: form.imagen
    };

    const res = await fetch('/api/productos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    const data = await res.json();
    if (res.ok) {
      setMsg('Producto creado');
      router.refresh();
    } else {
      setMsg(data.error || 'Error');
    }
  }

  return (
    <form onSubmit={submit} className="max-w-lg space-y-3">
      <input placeholder="Nombre" value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} className="w-full p-2 border" />
      <input placeholder="Cantidad (ej. 1 kg, 12 u)" value={form.cantidad} onChange={e => setForm({...form, cantidad: e.target.value})} className="w-full p-2 border" />
      <input placeholder="Categoria" value={form.categoria} onChange={e => setForm({...form, categoria: e.target.value})} className="w-full p-2 border" />
      <input placeholder="Precio" value={form.precio} onChange={e => setForm({...form, precio: e.target.value})} className="w-full p-2 border" />
      <input placeholder="Stock" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} className="w-full p-2 border" />
      <textarea placeholder="Descripcion" value={form.descripcion} onChange={e => setForm({...form, descripcion: e.target.value})} className="w-full p-2 border" />
      <input placeholder="URL imagen" value={form.imagen} onChange={e => setForm({...form, imagen: e.target.value})} className="w-full p-2 border" />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2">Crear producto</button>
      {msg && <p className="mt-2">{msg}</p>}
    </form>
  );
}