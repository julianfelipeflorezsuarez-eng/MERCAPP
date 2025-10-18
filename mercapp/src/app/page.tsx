"use client";

import Image from "next/image";
import { ShoppingBag } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-green-50 to-white flex items-center justify-center px-6 py-12">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-xl p-10 border border-gray-100 text-center">
        {/* Icono principal */}
        <div className="flex justify-center mb-6">
          <div className="bg-green-600 p-4 rounded-full shadow-md">
            <ShoppingBag className="text-white w-8 h-8" />
          </div>
        </div>

        {/* Título */}
        <h1 className="text-4xl font-extrabold text-green-700 mb-4 flex items-center justify-center gap-3">
          🛒 Bienvenido a <span className="text-green-800">MercApp</span>
        </h1>

        {/* Subtítulo */}
        <p className="text-gray-600 text-lg leading-relaxed mb-10">
          Tu supermercado virtual de confianza. Aquí podrás comprar productos,
          gestionar tu carrito y disfrutar de las mejores ofertas con solo unos clics.
        </p>

        {/* Imagen decorativa */}
        <div className="flex justify-center">
          <div className="relative w-80 h-48 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">
            <Image
              src="/images/supermercado.jpg"
              alt="Supermercado"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Pie de bienvenida */}
        <p className="text-gray-500 mt-10 text-sm">
          Explora, compra y ahorra con <span className="font-semibold text-green-600">MercApp</span>
        </p>
      </div>
    </div>
  );
}