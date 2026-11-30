import { Router } from 'express';
import { z } from 'zod';
import { CATEGORIES, REGIONS } from '../constants/enums.js';
import * as serviceController from '../controllers/service.controller.js';
import { optionalAuth, requireAuth } from '../middlewares/auth.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';

const router = Router();

const emptyToUndefined = (val) => (val === '' ? undefined : val);

const idParamSchema = z.object({
  id: z.coerce.number().int().positive('El ID del servicio debe ser válido.'),
});

const listQuerySchema = z.object({
  category: z.preprocess(emptyToUndefined, z.enum(CATEGORIES).optional()),
  region: z.preprocess(emptyToUndefined, z.enum(REGIONS).optional()),
  search: z.preprocess(emptyToUndefined, z.string().trim().max(120).optional()),
  featured: z.preprocess(
    emptyToUndefined,
    z
      .enum(['true', 'false'])
      .transform((val) => val === 'true')
      .optional()
  ),
  includeInactive: z.preprocess(
    emptyToUndefined,
    z
      .enum(['true', 'false'])
      .transform((val) => val === 'true')
      .optional()
  ),
});

const createServiceSchema = z.object({
  title: z.string().trim().min(3, 'El título debe tener al menos 3 caracteres.').max(180),
  category: z.enum(CATEGORIES),
  region: z.enum(REGIONS),
  destination: z.string().trim().min(2, 'El destino es obligatorio.').max(120),
  description: z.string().trim().min(10, 'La descripción debe tener al menos 10 caracteres.'),
  includes: z.preprocess(
    (val) => (typeof val === 'string' && val.trim() === '' ? null : val),
    z.string().trim().nullable().optional()
  ),
  price_reference: z.coerce
    .number()
    .positive('El precio referencial debe ser mayor a 0.'),
  is_price_from: z.boolean().optional().default(true),
  image_url: z
    .string()
    .trim()
    .url('Debe ingresar una URL de imagen válida.')
    .refine(
      (url) => /^https?:\/\//i.test(url),
      'La URL de imagen debe comenzar por http:// o https://'
    ),
  is_featured: z.boolean().optional().default(false),
  is_active: z.boolean().optional().default(true),
});

const updateServiceSchema = createServiceSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Debe proporcionar al menos un campo para actualizar.',
  });

router.get(
  '/',
  optionalAuth,
  validate({ query: listQuerySchema }),
  serviceController.list
);
router.get(
  '/:id',
  optionalAuth,
  validate({ params: idParamSchema }),
  serviceController.getById
);
router.post(
  '/',
  requireAuth,
  validate({ body: createServiceSchema }),
  serviceController.create
);
router.put(
  '/:id',
  requireAuth,
  validate({ params: idParamSchema, body: updateServiceSchema }),
  serviceController.update
);
router.delete(
  '/:id',
  requireAuth,
  validate({ params: idParamSchema }),
  serviceController.remove
);

export default router;
