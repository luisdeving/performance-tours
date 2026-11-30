import { env } from '../config/env.js';
import { AppError } from '../utils/appError.js';

export function notFoundHandler(req, _res, next) {
  next(new AppError(404, `Ruta no encontrada: ${req.method} ${req.originalUrl}`));
}

export function errorHandler(err, _req, res, _next) {
  let statusCode = 500;
  let message = 'Error interno del servidor.';
  let details;

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    details = err.details;
  } else if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    statusCode = 400;
    message = 'El cuerpo de la petición no es un JSON válido.';
  } else if (err?.code === 'P2002') {
    statusCode = 409;
    message = 'Ya existe un registro con un valor único duplicado.';
  } else if (err?.code === 'P2025') {
    statusCode = 404;
    message = 'Registro solicitado no encontrado.';
  } else if (err?.code === 'P2003') {
    statusCode = 400;
    message = 'Referencia inválida a un recurso relacionado.';
  }

  if (statusCode >= 500 && env.NODE_ENV !== 'test') {
    console.error('[Error]', err);
  }

  const payload = {
    success: false,
    message,
    ...(details !== undefined ? { details } : {}),
  };

  if (env.NODE_ENV === 'development' && statusCode >= 500 && err?.stack) {
    payload.stack = err.stack;
  }

  res.status(statusCode).json(payload);
}
