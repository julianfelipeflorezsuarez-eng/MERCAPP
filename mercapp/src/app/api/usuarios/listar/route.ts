import { NextResponse } from "next/server";
import pool from "src/lib/db"; // Asegúrate de que esta ruta sea correcta

// 🔹 Endpoint GET para listar todos los usuarios
export async function GET() {
  try {
    // Consulta a la base de datos
    const [rows]: any = await pool.query(
      "SELECT id, nombre, correo, rol FROM usuarios"
    );

    // Si no hay usuarios
    if (!rows || rows.length === 0) {
      return NextResponse.json(
        { message: "No hay usuarios registrados", data: [] },
        { status: 200 }
      );
    }

    // Retorna la lista de usuarios
    return NextResponse.json(rows, { status: 200 });

  } catch (error: any) {
    console.error("Error al listar usuarios:", error.message || error);
    return NextResponse.json(
      { message: "Error al obtener usuarios", error: error.message },
      { status: 500 }
    );
  }
}
