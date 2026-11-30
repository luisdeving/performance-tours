import { ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrencyExact, formatDateShort } from '../../utils/formatters.js';
import { buildWhatsAppUrl } from '../../utils/whatsapp.js';

export default function ReservationSuccess({ reservation }) {
  const whatsappUrl = buildWhatsAppUrl(reservation);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm max-w-2xl mx-auto text-center space-y-6">
      <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
        <CheckCircle2 className="w-9 h-9" />
      </div>

      <div>
        <span className="inline-block px-3 py-1 rounded-full bg-brand-50 text-brand-800 text-xs font-bold tracking-wide uppercase mb-2">
          Solicitud Registrada
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          ¡Gracias, {reservation.client_name}!
        </h1>
        <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto">
          Tu solicitud de viaje quedó guardada correctamente. Conserva tu código
          de seguimiento para recibir atención prioritaria.
        </p>
      </div>

      <div className="bg-brand-900 text-white rounded-2xl p-5 inline-block min-w-[240px]">
        <span className="text-xs uppercase tracking-wider text-brand-100 block mb-1">
          Código de Solicitud
        </span>
        <span className="text-2xl sm:text-3xl font-extrabold tracking-wider">
          {reservation.code}
        </span>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 text-left space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-600 pb-3 border-b border-slate-200">
          <span>
            Fecha tentativa:{' '}
            <strong className="text-slate-900">
              {formatDateShort(reservation.travel_date)}
            </strong>
          </span>
          <span>
            Pasajeros:{' '}
            <strong className="text-slate-900">
              {reservation.adults} adulto(s), {reservation.children} niño(s)
            </strong>
          </span>
        </div>

        <ul className="space-y-2 text-sm">
          {(reservation.items || []).map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-2 text-slate-700"
            >
              <span className="truncate">
                {item.service?.title || `Servicio #${item.service_id}`}{' '}
                <span className="text-slate-400">×{item.quantity}</span>
              </span>
              <span className="font-semibold text-slate-900 shrink-0">
                {formatCurrencyExact(
                  Number(item.unit_price_ref) * Number(item.quantity)
                )}
              </span>
            </li>
          ))}
        </ul>

        <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-700">
            Total referencial estimado:
          </span>
          <span className="text-lg font-extrabold text-brand-900">
            {formatCurrencyExact(reservation.total_estimated)}
          </span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base shadow-sm transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          <span>Enviar resumen por WhatsApp</span>
        </a>

        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al catálogo</span>
        </Link>
      </div>
    </div>
  );
}
