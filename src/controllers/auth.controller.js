import {
    buscarUsuario,
    registrarUsuario
} from '../services/auth.service.js';

export const register = async (req, res) => {
    try {
        // Obtener los datos enviados en el cuerpo de la solicitud
        const { usuario, password } = req.body;

        // Validar que ambos campos estén presentes
        if (!usuario || !password) {
            return res.status(400).json({
                mensaje: 'El usuario y la contraseña son obligatorios'
            });
        }

        // Validar la longitud del nombre de usuario
        if (typeof usuario !== 'string' || usuario.trim().length < 3 || usuario.trim().length > 30) {
            return res.status(400).json({
                mensaje: 'El usuario debe tener entre 3 y 30 caracteres'
            });
        }

        // Validar la contraseña
        if (typeof password !== 'string' ||
            Buffer.byteLength(password, 'utf8') < 8 ||
            Buffer.byteLength(password, 'utf8') > 72) {
            return res.status(400).json({
                mensaje: 'La contraseña debe tener entre 8 y 72 bytes'
            });
        }

        // Normalizar el nombre de usuario
        const usuarioNormalizado = usuario.trim();

        // Comprobar si el usuario ya está registrado
        const usuarioExistente = buscarUsuario(usuarioNormalizado);

        if (usuarioExistente) {
            return res.status(409).json({
                mensaje: 'El nombre de usuario ya está registrado'
            });
        }

        // Registrar el nuevo usuario
        const nuevoUsuario = await registrarUsuario(
            usuarioNormalizado,
            password
        );

        // Devolver la respuesta de registro exitoso
        return res.status(201).json({
            mensaje: 'Usuario registrado correctamente',
            usuario: nuevoUsuario
        });

    } catch (error) {
        // Registrar el error en la consola del servidor
        console.error('Error al registrar usuario:', error);

        return res.status(500).json({
            mensaje: 'Error interno del servidor'
        });
    }
};
