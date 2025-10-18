"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/usuarios/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo, contrasena }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Credenciales incorrectas");
        return;
      }

      // Guarda la sesión correctamente
      localStorage.setItem("usuario", JSON.stringify(data.usuario));

      alert(` Bienvenido ${data.usuario.nombre}`);
      window.location.href = "/"; // Recarga para que el Header lo lea
    } catch (err) {
      console.error(" Error al iniciar sesión:", err);
      setError("Error de conexión con el servidor");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white shadow-md rounded-lg p-8 w-96 text-center"
      >
        <h2 className="text-2xl font-bold mb-6">Iniciar Sesión</h2>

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

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded"
        >
          Ingresar
        </button>

        <p className="mt-4 text-sm">
          ¿No tienes una cuenta?{" "}
          <a
            href="/registro"
            className="text-green-700 font-semibold hover:underline"
          >
            Crear cuenta
          </a>
        </p>
      </form>
    </div>
  );
}
