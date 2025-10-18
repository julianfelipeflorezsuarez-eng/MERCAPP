import mysql from "mysql2/promise";

// 🔹 Creamos un "pool" (grupo de conexiones)
const pool = mysql.createPool({
  host: "localhost",     // Servidor local de XAMPP
  user: "root",          // Usuario por defecto
  password: "",          // Si tu XAMPP no tiene contraseña, déjalo vacío
  database: "mercapp",   // Aquí pon el nombre de tu base de datos
  port: 3306,            // Puerto estándar de MySQL en XAMPP
});

// 🔹 Exportamos el pool para usarlo en todas las rutas API
export default pool;