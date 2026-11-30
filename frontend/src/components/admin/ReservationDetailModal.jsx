import { Calendar, Loader2, Mail, Phone, Users, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { RESERVATION_STATUSES } from '../../config/constants.js';
import { formatCurrencyExact, formatDateShort } from '../../utils/formatters.js';
import ErrorBanner from '../common/ErrorBanner.jsx';
import StatusBadge from '../common/StatusBadge.jsx';

export default function ReservationDetailModal({
  reservation,
  onClose,
  onUpdateStatus,
}) {
  const [selectedStatus, setSelectedStatus] = useState('PENDIENTE');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (reservation) {
      setSelectedStatus(reservation.status);
      setError('');
    }
  }, [reservation]);

  if (!reservation) return null;

  const handleStatusSave = async () => {
    if (selectedStatus === reservation.status) return;
    setSaving(true);
    setError('');
    try {
      await onUpdateStatus(reservation.id, selectedStatus);
      onClose();
    } catch (err) {
      setError(err.message || 'No se pudo actualizar el estado.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Detalle de solicitud ${reservation.code}`}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-10">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-extrabold text-brand-900">
              Solicitud {reservation.code}
            </h2>
            <StatusBadge status={reservation.status} />
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500"
            aria-label="Cerrar detalle de solicitud"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <ErrorBanner message={error} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm">
            <div>
              <span className="text-xs font-semibold text-slate-500 block">
                Cliente
              </span>
              <span className="font-bold text-slate-900">
                {reservation.client_name}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-brand-600 shrink-0" />
              <span>{reservation.client_phone}</span>
            </div>

            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-brand-600 shrink-0" />
              <span>{reservation.client_email || 'No proporcionado'}</span>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-brand-600 shrink-0" />
              <span>Viaje: {formatDateShort(reservation.travel_date)}</span>
            </div>

            <div className="flex items-center gap-2 sm:col-span-2">
              <Users className="w-4 h-4 text-brand-600 shrink-0" />
              <span>
                {reservation.adults} adulto(s), {reservation.children} niño(s)
              </span>
            </div>

            {reservation.notes && (
              <div className="sm:col-span-2 pt-2 border-t border-slate-200">
                <span className="text-xs font-semibold text-slate-500 block mb-1">
                  Notas del cliente
                </span>
                <p className="text-slate-700">{reservation.notes}</p>
              </div>
            )}
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Servicios Solicitados
            </h3>
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3">Servicio</th>
                    <th className="py-2.5 px-3 text-center">Cant.</th>
                    <th className="py-2.5 px-3 text-right">Precio Ref.</th>
                    <th className="py-2.5 px-3 text-right">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {(reservation.items || []).map((item) => (
                    <tr key={item.id}>
                      <td className="py-2.5 px-3 font-medium text-slate-900">
                        {item.service?.title || `Servicio #${item.service_id}`}
                      </td>
                      <td className="py-2.5 px-3 text-center">{item.quantity}</td>
                      <td className="py-2.5 px-3 text-right">
                        {formatCurrencyExact(item.unit_price_ref)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-bold">
                        {formatCurrencyExact(
                          Number(item.unit_price_ref) * Number(item.quantity)
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-slate-50 border-t border-slate-200">
                  <tr>
                    <td
                      colSpan={3}
                      className="py-3 px-3 text-right font-bold text-slate-700"
                    >
                      Total Referencial Estimado:
                    </td>
                    <td className="py-3 px-3 text-right font-extrabold text-brand-900">
                      {formatCurrencyExact(reservation.total_estimated)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <div className="bg-brand-50/70 border border-brand-100 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex-1">
              <label
                htmlFor="reservation-status-select"
                className="block text-xs font-bold text-brand-900 mb-1"
              >
                Actualizar estado de gestión
              </label>
              <select
                id="reservation-status-select"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                {RESERVATION_STATUSES.map((st) => (
                  <option key={st.value} value={st.value}>
                    {st.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              disabled={saving || selectedStatus === reservation.status}
              onClick={handleStatusSave}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white text-sm font-bold sm:mt-5"
            >
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>Guardar Estado</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
