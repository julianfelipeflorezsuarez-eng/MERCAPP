// src/app/api/usuarios/registro/route.ts
import { NextResponse } from "next/server";
import pool from "src/lib/db"; // usa la ruta que tengas realmente (src/lib/db o @/lib/db)
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { nombre, correo, contrasena } = body;

    // Validaciones básicas
    if (!nombre || !correo || !contrasena) {
      return NextResponse.json({ message: "Faltan datos requeridos" }, { status: 400 });
    }

    // 1) Verificar si ya existe el correo
    const [existsRows]: any = await pool.query(
      "SELECT id FROM usuarios WHERE correo = ?",
      [correo]
    );

    if (Array.isArray(existsRows) && existsRows.length > 0) {
      return NextResponse.json({ message: "El correo ya está registrado" }, { status: 409 });
    }

    // 2) Hashear la contraseña
    const hash = await bcrypt.hash(contrasena, 10);

    // 3) Insertar nuevo usuario (rol = 'cliente' por defecto)
    const [result]: any = await pool.query(
      "INSERT INTO usuarios (nombre, correo, contrasena, rol) VALUES (?, ?, ?, ?)",
      [nombre, correo, hash, "cliente"]
    );

    // 4) Responder con éxito
    return NextResponse.json(
      { message: "Usuario registrado correctamente", id: result.insertId },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Error al registrar usuario:", error);
    return NextResponse.json({ message: "Error al registrar usuario", error: error.message }, { status: 500 });
  }
}