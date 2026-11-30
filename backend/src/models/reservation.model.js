import { prisma } from '../config/prisma.js';
import { AppError } from '../utils/appError.js';
import { generateReservationCode } from '../utils/codeGenerator.js';
import { formatService } from './service.model.js';

function formatReservation(reservation) {
  if (!reservation) return null;
  return {
    ...reservation,
    total_estimated: Number(Number(reservation.total_estimated).toFixed(2)),
    ...(Array.isArray(reservation.items)
      ? {
          items: reservation.items.map((item) => ({
            ...item,
            unit_price_ref: Number(Number(item.unit_price_ref).toFixed(2)),
            ...(item.service ? { service: formatService(item.service) } : {}),
          })),
        }
      : {}),
  };
}

function aggregateItemsByService(items) {
  const grouped = new Map();
  for (const item of items) {
    const currentQty = grouped.get(item.service_id) ?? 0;
    grouped.set(item.service_id, currentQty + item.quantity);
  }
  return Array.from(grouped.entries()).map(([service_id, quantity]) => ({
    service_id,
    quantity,
  }));
}

export async function createReservation({
  client_name,
  client_phone,
  client_email,
  travel_date,
  adults,
  children,
  notes,
  items,
}) {
  const normalizedItems = aggregateItemsByService(items);
  const serviceIds = normalizedItems.map((item) => item.service_id);

  const created = await prisma.$transaction(async (tx) => {
    const activeServices = await tx.service.findMany({
      where: {
        id: { in: serviceIds },
        is_active: true,
      },
    });

    const serviceMap = new Map(activeServices.map((s) => [s.id, s]));
    const invalidServiceIds = serviceIds.filter((id) => !serviceMap.has(id));

    if (invalidServiceIds.length > 0) {
      throw new AppError(
        400,
        'Uno o más servicios seleccionados no existen o no están disponibles actualmente.',
        { invalidServiceIds }
      );
    }

    let totalEstimated = 0;
    const itemCreates = normalizedItems.map(({ service_id, quantity }) => {
      const service = serviceMap.get(service_id);
      const unitPrice = Number(Number(service.price_reference).toFixed(2));
      totalEstimated += unitPrice * quantity;
      return {
        service_id,
        quantity,
        unit_price_ref: unitPrice,
      };
    });

    const code = await generateReservationCode(tx);

    return tx.reservation.create({
      data: {
        code,
        client_name,
        client_phone,
        client_email: client_email || null,
        travel_date,
        adults,
        children,
        notes: notes || null,
        total_estimated: Number(totalEstimated.toFixed(2)),
        status: 'PENDIENTE',
        items: {
          create: itemCreates,
        },
      },
      include: {
        items: {
          include: {
            service: true,
          },
        },
      },
    });
  });

  return formatReservation(created);
}

export async function findAll({ status } = {}) {
  const where = status ? { status } : {};

  const reservations = await prisma.reservation.findMany({
    where,
    orderBy: [{ created_at: 'desc' }, { id: 'desc' }],
    include: {
      items: {
        include: {
          service: true,
        },
      },
    },
  });

  return reservations.map(formatReservation);
}

export async function findById(id) {
  const reservation = await prisma.reservation.findUnique({
    where: { id },
    include: {
      items: {
        include: {
          service: true,
        },
      },
    },
  });

  return formatReservation(reservation);
}

export async function updateStatus(id, status) {
  const existing = await prisma.reservation.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError(404, 'Solicitud de reserva no encontrada.');
  }

  const updated = await prisma.reservation.update({
    where: { id },
    data: { status },
    include: {
      items: {
        include: {
          service: true,
        },
      },
    },
  });

  return formatReservation(updated);
}
