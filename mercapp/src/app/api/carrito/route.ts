import { NextResponse } from "next/server";
import pool from "src/lib/db";

export async function POST(req: Request) {
  try {
    const { usuario_id, items } = await req.json();

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { message: "El carrito está vacío" },
        { status: 400 }
      );
    }

    // Calcular el total de la compra
    const total = items.reduce((sum: number, item: any) => {
      const precio = Number(item.precio) || 0;
      const cantidad = Number(item.cantidad) || 1;
      return sum + precio * cantidad;
    }, 0);

    // Convertir los productos a JSON para guardarlos
    const productosJSON = JSON.stringify(items);

    // Insertar la venta en la base de datos
    const [result]: any = await pool.query(
      "INSERT INTO ventas (usuario_id, productos, total) VALUES (?, ?, ?)",
      [usuario_id || null, productosJSON, total]
    );

    console.log("Venta registrada con ID:", result.insertId);

    return NextResponse.json({
      message: "Compra registrada exitosamente",
      ventaId: result.insertId,
      total,
    });
  } catch (error: any) {
    console.error("Error al registrar compra:", error.message || error);
    return NextResponse.json(
      { message: "Error al registrar la compra", error: error.message },
      { status: 500 }
    );
  }
}
