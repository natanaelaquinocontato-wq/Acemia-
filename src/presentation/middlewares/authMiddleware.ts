import { Request, Response, NextFunction } from 'express';
import { JwtTokenProvider } from '../../infrastructure/auth/JwtTokenProvider.js';
import { AppError } from '../../shared/errors/AppError.js';

export interface AuthenticatedRequest extends Request {
  user?: {
    userId: string;
    email: string;
    tipo: 'ALUNO' | 'PERSONAL';
  };
}

export const authMiddleware = (
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw new AppError('Token não fornecido', 401);
  }

  const parts = authHeader.split(' ');

  if (parts.length !== 2) {
    throw new AppError('Formato de token inválido', 401);
  }

  const [scheme, token] = parts;

  if (!/^Bearer$/i.test(scheme)) {
    throw new AppError('Formato de token inválido', 401);
  }

  const tokenProvider = new JwtTokenProvider();
  const decoded = tokenProvider.verify(token);

  req.user = {
    userId: decoded.userId,
    email: decoded.email,
    tipo: decoded.tipo,
  };

  next();
};
