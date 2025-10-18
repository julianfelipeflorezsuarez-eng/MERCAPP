import { NextResponse } from "next/server";
import pool from "src/lib/db";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { correo, contrasena } = await req.json();

    const [rows]: any = await pool.query("SELECT * FROM usuarios WHERE correo = ?", [correo]);

    if (!rows.length) {
      return NextResponse.json({ message: "Usuario no encontrado" }, { status: 404 });
    }

    const usuario = rows[0];
    const isPasswordValid = await bcrypt.compare(contrasena, usuario.contrasena);

    if (!isPasswordValid) {
      return NextResponse.json({ message: "Contraseña incorrecta" }, { status: 401 });
    }

    //  Retornar solo datos seguros
    return NextResponse.json({
      message: "Login exitoso",
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        correo: usuario.correo,
        rol: usuario.rol,
      },
    });
  } catch (error: any) {
    console.error(" Error en login:", error.message);
    return NextResponse.json({ message: "Error en el servidor" }, { status: 500 });
  }
}
