import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

import {
    buscarUsuario,
    registrarUsuario,
    buscarUsuarioPorId
} from '../services/auth.service.js';

// Controlador para registrar usuarios
export const register = async (req, res) => {
    try {
        const { usuario, password } = req.body;

        // Validar que los campos estén presentes
        if (!usuario || !password) {
            return res.status(400).json({
                mensaje: 'El usuario y la contraseña son obligatorios'
            });
        }

        // Validar el nombre de usuario
        if (
            typeof usuario !== 'string' ||
            usuario.trim().length < 3 ||
            usuario.trim().length > 30
        ) {
            return res.status(400).json({
                mensaje: 'El usuario debe tener entre 3 y 30 caracteres'
            });
        }

        // Validar la longitud de la contraseña
        if (
            typeof password !== 'string' ||
            Buffer.byteLength(password, 'utf8') < 8 ||
            Buffer.byteLength(password, 'utf8') > 72
        ) {
            return res.status(400).json({
                mensaje: 'La contraseña debe tener entre 8 y 72 bytes'
            });
        }

        const usuarioNormalizado = usuario.trim();

        // Comprobar si el usuario ya existe
        const usuarioExistente = buscarUsuario(usuarioNormalizado);

        if (usuarioExistente) {
            return res.status(409).json({
                mensaje: 'El nombre de usuario ya está registrado'
            });
        }

        // Registrar el usuario en la base de datos
        const nuevoUsuario = await registrarUsuario(
            usuarioNormalizado,
            password
        );

        return res.status(201).json({
            mensaje: 'Usuario registrado correctamente',
            usuario: nuevoUsuario
        });

    } catch (error) {
        console.error('Error al registrar usuario:', error);

        return res.status(500).json({
            mensaje: 'Error interno del servidor'
        });
    }
};

// Controlador para iniciar sesión
export const login = async (req, res) => {
    try {
        // Obtener las credenciales enviadas
        const { usuario, password } = req.body;

        // Validar que los campos estén presentes
        if (
            typeof usuario !== 'string' ||
            typeof password !== 'string' ||
            !usuario.trim() ||
            !password
        ) {
            return res.status(400).json({
                mensaje: 'El usuario y la contraseña son obligatorios'
            });
        }

        // Buscar el usuario en la base de datos
        const usuarioEncontrado = buscarUsuario(usuario.trim());

        // Comprobar si el usuario existe
        if (!usuarioEncontrado) {
            return res.status(401).json({
                mensaje: 'Error en la autenticación'
            });
        }

        // Comparar la contraseña recibida con el hash almacenado
        const passwordValida = await bcrypt.compare(
            password,
            usuarioEncontrado.password
        );

        // Verificar si la contraseña es correcta
        if (!passwordValida) {
            return res.status(401).json({
                mensaje: 'Error en la autenticación'
            });
        }

        // Comprobar que la clave secreta JWT esté configurada
        if (!process.env.JWT_SECRET) {
            throw new Error('La clave JWT no está configurada');
        }

        // Generar el token de autenticación
        const token = jwt.sign(
            {
                usuario: usuarioEncontrado.usuario
            },
            process.env.JWT_SECRET,
            {
                subject: String(usuarioEncontrado.id),
                expiresIn: process.env.JWT_EXPIRES_IN || '1h'
            }
        );

        // Devolver la respuesta de autenticación satisfactoria
        return res.status(200).json({
            mensaje: 'Autenticación satisfactoria',
            token
        });

    } catch (error) {
        console.error('Error al iniciar sesión:', error);

        return res.status(500).json({
            mensaje: 'Error interno del servidor'
        });
    }
};

export const profile = (req, res) => {
    try {
        // Obtener el identificador del usuario desde el token
        const idUsuario = req.usuario.sub;

        // Buscar el usuario en la base de datos
        const usuarioEncontrado = buscarUsuarioPorId(idUsuario);

        // Comprobar que el usuario todavía exista
        if (!usuarioEncontrado) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }

        // Devolver únicamente información pública
        return res.status(200).json({
            mensaje: 'Acceso autorizado',
            usuario: {
                id: usuarioEncontrado.id,
                usuario: usuarioEncontrado.usuario,
                fechaRegistro: usuarioEncontrado.fecha_registro
            }
        });

    } catch (error) {
        console.error('Error al consultar el perfil:', error);

        return res.status(500).json({
            mensaje: 'Error interno del servidor'
        });
    }
};
