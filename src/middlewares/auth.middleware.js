
import jwt from 'jsonwebtoken';

// Middleware para verificar la autenticidad del token JWT
export const verificarToken = (req, res, next) => {
    try {
        // Obtener el encabezado de autorización
        const authHeader = req.headers.authorization;

        // Comprobar que exista el encabezado Bearer
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                mensaje: 'Acceso denegado. Se requiere un token de autenticación'
            });
        }

        // Extraer el token del encabezado
        const token = authHeader.split(' ')[1];

        // Comprobar que exista la clave secreta
        if (!process.env.JWT_SECRET) {
            throw new Error('La clave JWT no está configurada');
        }

        // Verificar la firma y la expiración del token
        const datosUsuario = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Guardar los datos del usuario en la solicitud
        req.usuario = datosUsuario;

        // Permitir que la solicitud continúe
        next();

    } catch (error) {
        // Diferenciar los errores de autenticación de los internos
        if (
            error.name === 'JsonWebTokenError' ||
            error.name === 'TokenExpiredError' ||
            error.name === 'NotBeforeError'
        ) {
            return res.status(401).json({
                mensaje: 'Token inválido o expirado'
            });
        }

        console.error('Error al verificar el token:', error);

        return res.status(500).json({
            mensaje: 'Error interno del servidor'
        });
    }
};
