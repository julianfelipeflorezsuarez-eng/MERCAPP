// src/app/api/login/route.ts
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import pool from "src/lib/db";

export async function POST(req: Request) {
  try {
    const { correo, contrasena } = await req.json();

    const [rows]: any = await pool.query("SELECT * FROM usuarios WHERE correo = ?", [correo]);

    if (!rows || rows.length === 0) {
      return NextResponse.json({ message: "Usuario no encontrado" }, { status: 404 });
    }

    const user = rows[0];
    const match = await bcrypt.compare(contrasena, user.contrasena);

    if (!match) {
      return NextResponse.json({ message: "Contraseña incorrecta" }, { status: 401 });
    }

    // Devolver solo datos públicos
    return NextResponse.json({
      message: "Login exitoso",
      usuario: { id: user.id, nombre: user.nombre, rol: user.rol, correo: user.correo },
    });
  } catch (error: any) {
    console.error("Error en login:", error.message || error);
    return NextResponse.json({ message: "Error al iniciar sesión" }, { status: 500 });
  }
}