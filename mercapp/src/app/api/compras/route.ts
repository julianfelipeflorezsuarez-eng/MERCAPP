import { NextResponse } from "next/server";
import pool from "src/lib/db";

export async function POST(req: Request) {
  try {
    const { usuario_id, total, productos } = await req.json();

    if (!usuario_id || !total || !productos || !Array.isArray(productos)) {
      return NextResponse.json({ message: "Datos incompletos" }, { status: 400 });
    }

    // 🔹 1. Registrar la compra en la tabla `ventas`
    const [result]: any = await pool.query(
      "INSERT INTO ventas (usuario_id, total, productos) VALUES (?, ?, ?)",
      [usuario_id, total, JSON.stringify(productos)]
    );

    // 🔹 2. Actualizar el stock de cada producto comprado
    for (const item of productos) {
      if (item.id && item.cantidad) {
        await pool.query(
          "UPDATE productos SET stock = stock - ? WHERE id = ? AND stock >= ?",
          [item.cantidad, item.id, item.cantidad]
        );
      }
    }

    return NextResponse.json(
      { message: "Compra registrada y stock actualizado ", ventaId: result.insertId },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Error al registrar compra:", error);
    return NextResponse.json(
      { message: "Error al registrar la compra", error: error.message },
      { status: 500 }
    );
  }
}
