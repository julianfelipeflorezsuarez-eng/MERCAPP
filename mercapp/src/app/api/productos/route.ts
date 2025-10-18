import { NextResponse } from "next/server";
import pool from "src/lib/db";

export async function GET() {
  try {
    const [rows]: any = await pool.query("SELECT * FROM productos");
    console.log("Productos cargados:", rows.length);
    return NextResponse.json(rows);
  } catch (error: any) {
    console.error("Error al obtener productos:", error);
    return NextResponse.json(
      { message: "Error al obtener productos", error: error.message },
      { status: 500 }
    );
  }
}