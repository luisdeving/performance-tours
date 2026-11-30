import { prisma } from '../config/prisma.js';

/**
 * Genera el siguiente código secuencial de solicitud en formato PT-YYYY-NNN.
 * Debe ejecutarse dentro de la transacción de creación de reserva.
 * @param {import('@prisma/client').Prisma.TransactionClient} [tx]
 * @returns {Promise<string>}
 */
export async function generateReservationCode(tx = prisma) {
  const year = new Date().getFullYear();
  const prefix = `PT-${year}-`;

  const lastReservation = await tx.reservation.findFirst({
    where: {
      code: { startsWith: prefix },
    },
    orderBy: {
      id: 'desc',
    },
    select: {
      code: true,
    },
  });

  let nextNumber = 1;
  if (lastReservation?.code) {
    const suffix = lastReservation.code.slice(prefix.length);
    const parsed = Number.parseInt(suffix, 10);
    if (Number.isFinite(parsed) && parsed > 0) {
      nextNumber = parsed + 1;
    }
  }

  const padded = String(nextNumber).padStart(3, '0');
  return `${prefix}${padded}`;
}
