// src/app/api/usuarios/empleados/route.ts
import { NextResponse } from "next/server";
import pool from "src/lib/db";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { nombre, correo, contrasena } = body || {};

    console.log("/api/usuarios/empleados recibidos:", { nombre, correo });

    if (!nombre || !correo || !contrasena) {
      return NextResponse.json({ message: "Faltan datos requeridos" }, { status: 400 });
    }

    const [existente]: any = await pool.query("SELECT id FROM usuarios WHERE correo = ?", [correo]);
    if (Array.isArray(existente) && existente.length > 0) {
      return NextResponse.json({ message: "El correo ya está registrado" }, { status: 409 });
    }

    const hash = await bcrypt.hash(contrasena, 10);
    const [result]: any = await pool.query(
      "INSERT INTO usuarios (nombre, correo, contrasena, rol) VALUES (?, ?, ?, 'empleado')",
      [nombre, correo, hash]
    );

    return NextResponse.json({ message: "Empleado creado correctamente", id: result.insertId }, { status: 201 });
  } catch (error: any) {
    console.error("Error en /api/usuarios/empleados:", error);
    return NextResponse.json({ message: "Error interno", error: error.message || String(error) }, { status: 500 });
  }
}
