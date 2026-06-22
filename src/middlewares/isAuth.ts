// src/middlewares/isAuth.ts
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// Extendemos el Request de Express para poder inyectarle el usuario
export interface AuthRequest extends Request {
  user?: any;
}

export const isAuth = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Acceso denegado. Token no proporcionado.' });
    return;
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
    req.user = decoded; // Guardamos los datos del token en la request
    next(); // Pasamos al siguiente controlador
  } catch (error) {
    res.status(403).json({ error: 'Token inválido o expirado.' });
  }
};