import { NextResponse } from 'next/server';
import pool from "src/lib/db";

type Params = { params: { id: string } };

// Obtener un producto por ID
export async function GET(_req: Request, { params }: Params) {
  try {
    const id = Number(params.id);
    const [rows] = await pool.query(
      'SELECT id, nombre, cantidad, descripcion, precio, stock, categoria, imagen FROM productos WHERE id = ?',
      [id]
    );

    const producto = (rows as any[])[0];
    if (!producto) {
      return NextResponse.json({ error: 'Producto no encontrado' }, { status: 404 });
    }

    return NextResponse.json(producto);
  } catch (error) {
    console.error('Error al obtener producto:', error);
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}

// Actualizar un producto existente
export async function PUT(req: Request, { params }: Params) {
  try {
    const id = Number(params.id);
    const body = await req.json();

    // Campos válidos
    const campos = ['nombre', 'cantidad', 'descripcion', 'precio', 'stock', 'categoria', 'imagen'];
    const valores: any[] = [];
    const partesSet: string[] = [];

    // Recorremos los campos enviados y los agregamos a la consulta
    for (const campo of campos) {
      if (Object.prototype.hasOwnProperty.call(body, campo)) {
        partesSet.push(`${campo} = ?`);
        valores.push(body[campo]);
      }
    }

    if (partesSet.length === 0) {
      return NextResponse.json({ error: 'No se enviaron campos para actualizar' }, { status: 400 });
    }

    valores.push(id);
    const sql = `UPDATE productos SET ${partesSet.join(', ')} WHERE id = ?`;
    await pool.query(sql, valores);

    return NextResponse.json({ message: 'Producto actualizado correctamente' });
  } catch (error) {
    console.error('Error al actualizar producto:', error);
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}

// Eliminar un producto
export async function DELETE(_req: Request, { params }: Params) {
  try {
    const id = Number(params.id);
    await pool.query('DELETE FROM productos WHERE id = ?', [id]);
    return NextResponse.json({ message: 'Producto eliminado correctamente' });
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}
