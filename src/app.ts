// src/app.ts
import express from 'express';
import dotenv from 'dotenv';
import { register, login } from './controllers/auth.controller';
import { isAuth, AuthRequest } from './middlewares/isAuth';

dotenv.config();

const app = express();
app.use(express.json());

// Rutas Públicas
app.post('/auth/register', register);
app.post('/auth/login', login);

// Ruta Privada (Protegida por el middleware isAuth)
app.get('/api/perfil', isAuth, (req: AuthRequest, res) => {
  res.json({
    mensaje: '¡Bienvenido a la ruta protegida!',
    datosDelToken: req.user
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor de Autenticación corriendo en puerto ${PORT}...`);
});