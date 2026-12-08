import express from 'express';

// Importar los controladores de autenticación
import {
    register,
    login
} from '../controllers/auth.controller.js';

// Crear el enrutador
const router = express.Router();

// Ruta para registrar usuarios
router.post('/register', register);

// Ruta para iniciar sesión
router.post('/login', login);

// Exportar las rutas
export default router;
