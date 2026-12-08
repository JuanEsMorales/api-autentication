import Database from 'better-sqlite3';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Obtener la ruta del archivo actual en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define la ubicación del archivo de base de datos
const dbPath = path.join(__dirname, 'usuarios.db');

// Crea o abre la base de datos SQLite
const db = new Database(dbPath);

// Activa las claves foráneas
db.pragma('foreign_keys = ON');

// Crea la tabla de usuarios si todavía no existe
db.exec(`
    CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        usuario TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP
    );
`);

// Exporta la conexión para utilizarla en otros módulos
export default db;
