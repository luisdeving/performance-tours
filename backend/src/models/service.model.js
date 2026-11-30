import { prisma } from '../config/prisma.js';
import { AppError } from '../utils/appError.js';

function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function formatService(service) {
  if (!service) return null;
  return {
    ...service,
    price_reference: Number(Number(service.price_reference).toFixed(2)),
  };
}

export async function findAll({
  category,
  region,
  search,
  featured,
  includeInactive = false,
} = {}) {
  const where = {};

  if (!includeInactive) {
    where.is_active = true;
  }
  if (category) {
    where.category = category;
  }
  if (region) {
    where.region = region;
  }
  if (typeof featured === 'boolean') {
    where.is_featured = featured;
  }

  const services = await prisma.service.findMany({
    where,
    orderBy: [{ is_featured: 'desc' }, { id: 'asc' }],
  });

  const normalizedQuery = normalizeText(search);
  const filtered = normalizedQuery
    ? services.filter((service) => {
        const haystack = [
          service.title,
          service.destination,
          service.description,
        ]
          .map(normalizeText)
          .join(' ');
        return haystack.includes(normalizedQuery);
      })
    : services;

  return filtered.map(formatService);
}

export async function findById(id, { includeInactive = false } = {}) {
  const service = await prisma.service.findFirst({
    where: {
      id,
      ...(includeInactive ? {} : { is_active: true }),
    },
  });

  return formatService(service);
}

export async function create(data) {
  const created = await prisma.service.create({
    data,
  });
  return formatService(created);
}

export async function update(id, data) {
  const existing = await prisma.service.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError(404, 'Servicio no encontrado.');
  }

  const updated = await prisma.service.update({
    where: { id },
    data,
  });
  return formatService(updated);
}

export async function remove(id) {
  const existing = await prisma.service.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError(404, 'Servicio no encontrado.');
  }

  const linkedItemsCount = await prisma.reservationItem.count({
    where: { service_id: id },
  });

  if (linkedItemsCount > 0) {
    const deactivated = await prisma.service.update({
      where: { id },
      data: { is_active: false },
    });
    return {
      action: 'deactivated',
      service: formatService(deactivated),
    };
  }

  const deleted = await prisma.service.delete({
    where: { id },
  });
  return {
    action: 'deleted',
    service: formatService(deleted),
  };
}
