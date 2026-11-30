import { Router } from 'express';
import { z } from 'zod';
import { RESERVATION_STATUSES } from '../constants/enums.js';
import * as reservationController from '../controllers/reservation.controller.js';
import { requireAuth } from '../middlewares/auth.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';

const router = Router();

const emptyToNull = (val) =>
  typeof val === 'string' && val.trim() === '' ? null : val;
const emptyToUndefined = (val) => (val === '' ? undefined : val);

const idParamSchema = z.object({
  id: z.coerce.number().int().positive('El ID de solicitud debe ser válido.'),
});

const createReservationSchema = z.object({
  client_name: z
    .string()
    .trim()
    .min(2, 'El nombre del cliente es obligatorio.')
    .max(150),
  client_phone: z
    .string()
    .trim()
    .min(6, 'El teléfono o WhatsApp de contacto es obligatorio.')
    .max(40),
  client_email: z.preprocess(
    emptyToNull,
    z.string().trim().email('Correo electrónico inválido.').max(150).nullable().optional()
  ),
  travel_date: z
    .string()
    .trim()
    .min(1, 'La fecha tentativa de viaje es obligatoria.')
    .refine((val) => !Number.isNaN(Date.parse(val)), 'Fecha de viaje inválida.')
    .transform((val) => new Date(val)),
  adults: z.coerce.number().int().min(1).max(100).optional().default(1),
  children: z.coerce.number().int().min(0).max(100).optional().default(0),
  notes: z.preprocess(
    emptyToNull,
    z.string().trim().max(2000).nullable().optional()
  ),
  items: z
    .array(
      z.object({
        service_id: z.coerce.number().int().positive(),
        quantity: z.coerce.number().int().min(1).max(100).optional().default(1),
      })
    )
    .min(1, 'Debe seleccionar al menos un servicio para enviar la solicitud.'),
});

const listQuerySchema = z.object({
  status: z.preprocess(
    emptyToUndefined,
    z.enum(RESERVATION_STATUSES).optional()
  ),
});

const updateStatusSchema = z.object({
  status: z.enum(RESERVATION_STATUSES),
});

router.post(
  '/',
  validate({ body: createReservationSchema }),
  reservationController.create
);
router.get(
  '/',
  requireAuth,
  validate({ query: listQuerySchema }),
  reservationController.list
);
router.get(
  '/:id',
  requireAuth,
  validate({ params: idParamSchema }),
  reservationController.getById
);
router.patch(
  '/:id/status',
  requireAuth,
  validate({ params: idParamSchema, body: updateStatusSchema }),
  reservationController.updateStatus
);

export default router;
