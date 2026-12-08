import express from 'express';

// Importar el controlador de registro
import { register } from '../controllers/auth.controller.js';

// Crear el enrutador de autenticación
const router = express.Router();

// Endpoint para registrar usuarios
router.post('/register', register);

// Exportar las rutas
export default router;
