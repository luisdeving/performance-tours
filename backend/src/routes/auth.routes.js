import { Router } from 'express';
import { z } from 'zod';
import * as authController from '../controllers/auth.controller.js';
import { requireAuth } from '../middlewares/auth.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';

const router = Router();

const loginSchema = z.object({
  email: z.string().trim().email('Debe ingresar un correo válido.'),
  password: z.string().min(1, 'La contraseña es requerida.'),
});

router.post('/login', validate({ body: loginSchema }), authController.login);
router.get('/me', requireAuth, authController.me);

export default router;
