import { ROLES } from '../constants/enums.js';
import { findPublicById } from '../models/user.model.js';
import { AppError } from '../utils/appError.js';
import { verifyToken } from '../utils/jwt.js';

function extractBearerToken(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader || typeof authHeader !== 'string') {
    return null;
  }
  const [scheme, token] = authHeader.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return null;
  }
  return token.trim();
}

async function resolveAdminUser(token) {
  const decoded = verifyToken(token);
  const userId = Number(decoded?.sub);
  if (!Number.isInteger(userId) || userId <= 0) {
    return null;
  }
  const user = await findPublicById(userId);
  if (!user || user.role !== ROLES.ADMIN) {
    return null;
  }
  return user;
}

export async function requireAuth(req, _res, next) {
  try {
    const token = extractBearerToken(req);
    if (!token) {
      throw new AppError(
        401,
        'Autenticación requerida. Incluye el token Bearer en la cabecera Authorization.'
      );
    }

    const user = await resolveAdminUser(token);
    if (!user) {
      throw new AppError(401, 'Token inválido o usuario no autorizado.');
    }

    req.user = user;
    next();
  } catch (error) {
    if (error instanceof AppError) {
      return next(error);
    }
    return next(new AppError(401, 'Token inválido o expirado.'));
  }
}

export async function optionalAuth(req, _res, next) {
  try {
    const token = extractBearerToken(req);
    if (!token) {
      req.user = null;
      return next();
    }

    const user = await resolveAdminUser(token);
    req.user = user || null;
    return next();
  } catch {
    req.user = null;
    return next();
  }
}
