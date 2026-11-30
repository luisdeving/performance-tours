import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

/**
 * Firma un token JWT con los datos esenciales de la sesión.
 * @param {{ sub: number, email: string, role: string }} payload
 * @returns {string}
 */
export function signToken(payload) {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN,
  });
}

/**
 * Verifica y decodifica un token JWT.
 * @param {string} token
 * @returns {jwt.JwtPayload}
 */
export function verifyToken(token) {
  return jwt.verify(token, env.JWT_SECRET);
}
