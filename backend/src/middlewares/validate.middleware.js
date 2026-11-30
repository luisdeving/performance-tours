import { ZodError } from 'zod';
import { AppError } from '../utils/appError.js';

/**
 * Middleware genérico de validación con esquemas Zod para params, query y body.
 * @param {{ body?: import('zod').ZodTypeAny, query?: import('zod').ZodTypeAny, params?: import('zod').ZodTypeAny }} schemas
 */
export function validate(schemas) {
  return (req, _res, next) => {
    try {
      if (schemas.params) {
        req.params = schemas.params.parse(req.params);
      }
      if (schemas.query) {
        req.validatedQuery = schemas.query.parse(req.query);
      }
      if (schemas.body) {
        req.body = schemas.body.parse(req.body);
      }
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const details = error.issues.map((issue) => ({
          field: issue.path.join('.') || 'payload',
          message: issue.message,
        }));
        return next(
          new AppError(400, 'Error de validación en los datos enviados.', details)
        );
      }
      return next(error);
    }
  };
}
