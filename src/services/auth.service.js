
import db from '../database/db.js';
import bcrypt from 'bcrypt';

// Cantidad de rondas de procesamiento para bcrypt
const SALT_ROUNDS = 12;

// Buscar un usuario por su nombre de usuario
export const buscarUsuario = (usuario) => {
    const consulta = db.prepare(
        'SELECT * FROM usuarios WHERE usuario = ?'
    );

    return consulta.get(usuario);
};

// Registrar un nuevo usuario
export const registrarUsuario = async (usuario, password) => {

    // Generar un hash seguro de la contraseña
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    // Preparar la consulta para insertar el usuario
    const consulta = db.prepare(`
        INSERT INTO usuarios (usuario, password)
        VALUES (?, ?)
    `);

    // Guardar el usuario en la base de datos
    const resultado = consulta.run(usuario, passwordHash);

    return {
        id: resultado.lastInsertRowid,
        usuario
    };
};

export const buscarUsuarioPorId = (id) => {
    const consulta = db.prepare(
        'SELECT id, usuario, fecha_registro FROM usuarios WHERE id = ?'
    );

    return consulta.get(id);
};
