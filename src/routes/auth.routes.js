import express from 'express';

// Importar los controladores de autenticación
import {
    register,
    login,
    profile
} from '../controllers/auth.controller.js';

// Importar el middleware de autenticación
import { verificarToken } from '../middlewares/auth.middleware.js';

// Crear el enrutador
const router = express.Router();

// Ruta para registrar usuarios
router.post('/register', register);

// Ruta para iniciar sesión
router.post('/login', login);

// Ruta protegida para consultar el perfil
router.get('/profile', verificarToken, profile);

// Exportar las rutas
export default router;
