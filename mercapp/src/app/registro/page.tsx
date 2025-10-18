"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegistroPage() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");
  const router = useRouter();

  const handleRegistro = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setExito("");

    try {
      const res = await fetch("/api/usuarios/registro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, correo, contrasena }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Error al registrar usuario");
        return;
      }

      setExito("Usuario registrado correctamente");
      setTimeout(() => router.push("/login"), 1500);
    } catch (err) {
      console.error("Error en frontend:", err);
      setError("Error de conexión con el servidor");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleRegistro}
        className="bg-white shadow-md rounded-lg p-8 w-96 text-center"
      >
        <h2 className="text-2xl font-bold mb-6">Crear cuenta</h2>

        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
        />
        <input
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
        />

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
        {exito && <p className="text-green-600 text-sm mb-3">{exito}</p>}

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded"
        >
          Registrarse
        </button>

        <p className="mt-4 text-sm">
          ¿Ya tienes una cuenta?{" "}
          <a
            href="/login"
            className="text-green-700 font-semibold hover:underline"
          >
            Inicia sesión
          </a>
        </p>
      </form>
    </div>
  );
}
