import { formatCurrencyExact, formatDateShort } from './formatters.js';

export function buildWhatsAppUrl(reservation) {
  const rawPhone =
    import.meta.env.VITE_AGENCY_WHATSAPP || '584120000000';
  const cleanPhone = String(rawPhone).replace(/[^\d]/g, '');

  const itemsLines = (reservation.items || []).map((item, idx) => {
    const title = item.service?.title || `Servicio #${item.service_id}`;
    const subtotal = Number(item.unit_price_ref) * Number(item.quantity);
    return `${idx + 1}. ${title} (x${item.quantity}) — Ref. ${formatCurrencyExact(subtotal)}`;
  });

  const lines = [
    `Hola Performance Tours! Acabo de registrar mi solicitud de viaje:`,
    ``,
    `*Código de Solicitud:* ${reservation.code}`,
    `*Cliente:* ${reservation.client_name}`,
    `*Teléfono:* ${reservation.client_phone}`,
    ...(reservation.client_email ? [`*Correo:* ${reservation.client_email}`] : []),
    `*Fecha tentativa:* ${formatDateShort(reservation.travel_date)}`,
    `*Pasajeros:* ${reservation.adults} adulto(s), ${reservation.children} niño(s)`,
    ``,
    `*Servicios seleccionados:*`,
    ...itemsLines,
    ``,
    `*Total referencial estimado:* ${formatCurrencyExact(reservation.total_estimated)}`,
    ...(reservation.notes ? [`*Notas:* ${reservation.notes}`] : []),
    ``,
    `_Nota: Precios referenciales sujetos a confirmación de disponibilidad._`,
  ];

  const encodedText = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${cleanPhone}?text=${encodedText}`;
}
