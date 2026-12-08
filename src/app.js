import express from 'express';
import 'dotenv/config';

// Importar la conexión a la base de datos
import db from './database/db.js';
// Importar rutas de autenticación
import authRoutes from './routes/auth.routes.js';

// Crear la aplicación Express
const app = express();

// Definir el puerto del servidor
const PORT = process.env.PORT || 3000;

// Middleware para interpretar solicitudes JSON
app.use(express.json());
// Registrar las rutas de autenticación
app.use('/api/auth', authRoutes);

// Ruta principal para comprobar que el servidor funciona
app.get('/', (req, res) => {
    res.status(200).json({
        mensaje: 'API de autenticación funcionando correctamente'
    });
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
