"use client";
import Link from "next/link";
import { useAuth } from "src/context/AuthContext";

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="bg-green-700 text-white shadow-md font-[Poppins]">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        {/* LOGO */}
        <Link
          href="/"
          className="text-3xl font-extrabold tracking-wide hover:opacity-90 transition-opacity"
        >
          MercApp
        </Link>

        {/* MENÚ DE NAVEGACIÓN */}
        <nav className="flex space-x-6 text-lg font-medium">
          <Link
            href="/"
            className="hover:bg-green-600 px-4 py-2 rounded-md transition-colors duration-300"
          >
            Inicio
          </Link>

          <Link
            href="/productos"
            className="hover:bg-green-600 px-4 py-2 rounded-md transition-colors duration-300"
          >
            Productos
          </Link>

          <Link
            href="/carrito"
            className="hover:bg-green-600 px-4 py-2 rounded-md transition-colors duration-300"
          >
            Carrito
          </Link>

          {/* Si hay un usuario logueado */}
          {user ? (
            <>
              {/* ADMIN: ve Administración + Stock */}
              {user.rol === "admin" && (
                <>
                  <Link
                    href="/admin"
                    className="hover:bg-green-600 px-4 py-2 rounded-md transition-colors duration-300"
                  >
                    Administración
                  </Link>
                  <Link
                    href="/empleado"
                    className="hover:bg-green-600 px-4 py-2 rounded-md transition-colors duration-300"
                  >
                    Stock
                  </Link>
                </>
              )}

              {/* EMPLEADO: solo ve Stock */}
              {user.rol === "empleado" && (
                <Link
                  href="/empleado"
                  className="hover:bg-green-600 px-4 py-2 rounded-md transition-colors duration-300"
                >
                  Stock
                </Link>
              )}

              {/* BOTÓN CERRAR SESIÓN */}
              <button
                onClick={logout}
                className="hover:bg-red-600 bg-red-500 px-4 py-2 rounded-md transition-colors duration-300"
              >
                Cerrar sesión
              </button>
            </>
          ) : (
            // Si no hay usuario logueado
            <Link
              href="/login"
              className="hover:bg-green-600 px-4 py-2 rounded-md transition-colors duration-300"
            >
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}