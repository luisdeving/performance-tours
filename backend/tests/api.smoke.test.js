import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import app from '../src/app.js';
import { prisma } from '../src/config/prisma.js';
import { CATEGORIES, REGIONS } from '../src/constants/enums.js';

let server;
let baseUrl;
let adminToken;
let tempServiceId;
let unlinkedServiceId;
let tempReservationId;

async function apiFetch(path, options = {}) {
  const res = await fetch(`${baseUrl}${path}`, options);
  const body = await res.json().catch(() => null);
  return { status: res.status, body };
}

describe('Performance Tours API - Smoke Tests', () => {
  before(async () => {
    server = await new Promise((resolve) => {
      const instance = app.listen(0, () => resolve(instance));
    });
    const { port } = server.address();
    baseUrl = `http://127.0.0.1:${port}/api`;
  });

  after(async () => {
    if (tempReservationId) {
      await prisma.reservation.deleteMany({
        where: { id: tempReservationId },
      });
    }
    const idsToDelete = [tempServiceId, unlinkedServiceId].filter(Boolean);
    if (idsToDelete.length > 0) {
      await prisma.service.deleteMany({
        where: { id: { in: idsToDelete } },
      });
    }
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
    await prisma.$disconnect();
  });

  test('GET /api/health responde 200 OK', async () => {
    const { status, body } = await apiFetch('/health');
    assert.equal(status, 200);
    assert.equal(body.success, true);
    assert.equal(body.status, 'ok');
  });

  test('Autenticación: rechaza credenciales inválidas (401) y valida login + /me', async () => {
    const invalid = await apiFetch('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: process.env.ADMIN_EMAIL,
        password: 'clave-incorrecta',
      }),
    });
    assert.equal(invalid.status, 401);

    const valid = await apiFetch('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
      }),
    });
    assert.equal(valid.status, 200);
    assert.ok(valid.body?.data?.token);
    assert.equal(valid.body?.data?.user?.role, 'ADMIN');
    adminToken = valid.body.data.token;

    const noAuthMe = await apiFetch('/auth/me');
    assert.equal(noAuthMe.status, 401);

    const authMe = await apiFetch('/auth/me', {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(authMe.status, 200);
    assert.equal(authMe.body?.data?.user?.email, process.env.ADMIN_EMAIL);
    assert.equal(authMe.body?.data?.user?.password_hash, undefined);
  });

  test('Catálogo público: cubre las 8 categorías, 4 regiones y búsqueda', async () => {
    const all = await apiFetch('/services');
    assert.equal(all.status, 200);
    assert.ok(all.body.count >= 16);

    for (const category of CATEGORIES) {
      const res = await apiFetch(`/services?category=${category}`);
      assert.equal(res.status, 200);
      assert.ok(
        res.body.count >= 2,
        `Se esperaban >=2 servicios en categoría ${category}`
      );
    }

    for (const region of REGIONS) {
      const res = await apiFetch(`/services?region=${region}`);
      assert.equal(res.status, 200);
      assert.ok(
        res.body.count >= 1,
        `Se esperaban >=1 servicios en región ${region}`
      );
    }

    const searchRes = await apiFetch('/services?search=cancun');
    assert.equal(searchRes.status, 200);
    assert.ok(searchRes.body.count >= 1);
  });

  test('RBAC: bloquea operaciones protegidas sin JWT (401)', async () => {
    const postService = await apiFetch('/services', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'Intento sin token',
        category: 'TOURS',
        region: 'NACIONAL',
        destination: 'Caracas',
        description: 'Descripción de prueba suficientemente larga',
        price_reference: 100,
        image_url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
      }),
    });
    assert.equal(postService.status, 401);

    const listReservations = await apiFetch('/reservations');
    assert.equal(listReservations.status, 401);
  });

  test('CRUD Servicios + Reservas (cálculo server-side, código único y RN-03)', async () => {
    // Crear servicio temporal ligado a futura reserva
    const createRes = await apiFetch('/services', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        title: 'Paquete Smoke Test Morrocoy',
        category: 'TOURS',
        region: 'NACIONAL',
        destination: 'Parque Nacional Morrocoy',
        description: 'Excursión de prueba automatizada con lancha y almuerzo.',
        includes: 'Traslado en lancha y almuerzo',
        price_reference: 140,
        is_price_from: true,
        image_url:
          'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
        is_featured: false,
        is_active: true,
      }),
    });
    assert.equal(createRes.status, 201);
    tempServiceId = createRes.body.data.id;

    // Actualizar tarifa referencial
    const updateRes = await apiFetch(`/services/${tempServiceId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ price_reference: 160 }),
    });
    assert.equal(updateRes.status, 200);
    assert.equal(updateRes.body.data.price_reference, 160);

    // Rechazar reserva vacía (RN-02)
    const emptyReservation = await apiFetch('/reservations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        client_name: 'Cliente Prueba',
        client_phone: '+584120001122',
        travel_date: '2026-12-30',
        items: [],
      }),
    });
    assert.equal(emptyReservation.status, 400);

    // Crear reserva válida y verificar cálculo en servidor (ignora precios cliente)
    const createReservation = await apiFetch('/reservations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        client_name: 'Carlos Smoke Test',
        client_phone: '+584120001122',
        client_email: 'carlos.smoke@example.com',
        travel_date: '2026-12-30',
        adults: 2,
        children: 0,
        notes: 'Reserva generada por suite automatizada',
        items: [{ service_id: tempServiceId, quantity: 3, unit_price_ref: 1 }],
      }),
    });
    assert.equal(createReservation.status, 201);
    const reservation = createReservation.body.data;
    tempReservationId = reservation.id;

    assert.match(reservation.code, /^PT-\d{4}-\d{3,}$/);
    assert.equal(reservation.total_estimated, 480); // 160 * 3 calculado en servidor
    assert.equal(reservation.status, 'PENDIENTE');

    // Consultar detalle y actualizar estado como admin
    const getDetail = await apiFetch(`/reservations/${tempReservationId}`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(getDetail.status, 200);
    assert.equal(getDetail.body.data.items.length, 1);

    const patchStatus = await apiFetch(
      `/reservations/${tempReservationId}/status`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status: 'CONFIRMADA' }),
      }
    );
    assert.equal(patchStatus.status, 200);
    assert.equal(patchStatus.body.data.status, 'CONFIRMADA');

    // RN-03: eliminar servicio con reservas asociadas aplica desactivación lógica
    const softDelete = await apiFetch(`/services/${tempServiceId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(softDelete.status, 200);
    assert.equal(softDelete.body.data.action, 'deactivated');
    assert.equal(softDelete.body.data.service.is_active, false);

    // El servicio desactivado no es visible para el público
    const publicDetail = await apiFetch(`/services/${tempServiceId}`);
    assert.equal(publicDetail.status, 404);

    // Servicio sin reservas se elimina físicamente
    const unlinkedRes = await apiFetch('/services', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        title: 'Servicio Temporal Sin Reservas',
        category: 'TRASLADOS',
        region: 'NACIONAL',
        destination: 'Caracas',
        description: 'Servicio temporal para validar borrado físico en catálogo.',
        price_reference: 45,
        image_url:
          'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800',
      }),
    });
    assert.equal(unlinkedRes.status, 201);
    unlinkedServiceId = unlinkedRes.body.data.id;

    const hardDelete = await apiFetch(`/services/${unlinkedServiceId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(hardDelete.status, 200);
    assert.equal(hardDelete.body.data.action, 'deleted');
    unlinkedServiceId = null;
  });

  test('Ruta inexistente devuelve 404 con formato JSON uniforme', async () => {
    const res = await apiFetch('/ruta-inexistente');
    assert.equal(res.status, 404);
    assert.equal(res.body.success, false);
  });
});
