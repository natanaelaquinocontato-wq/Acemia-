import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../../shared/errors/AppError.js';

export const errorMiddleware = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  // Erro de validação do Zod
  if (error instanceof ZodError) {
    res.status(400).json({
      status: 'error',
      message: 'Erro de validação',
      errors: error.errors.map((e) => ({
        field: e.path.join('.'),
        message: e.message,
      })),
    });
    return;
  }

  // Erro de aplicação customizado
  if (error instanceof AppError) {
    res.status(error.statusCode).json({
      status: 'error',
      message: error.message,
    });
    return;
  }

  // Erro interno do servidor
  console.error('[ERROR]', error);
  res.status(500).json({
    status: 'error',
    message: 'Erro interno do servidor',
  });
};
