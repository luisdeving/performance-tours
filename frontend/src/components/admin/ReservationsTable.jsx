import { Eye } from 'lucide-react';
import { RESERVATION_STATUSES } from '../../config/constants.js';
import { formatCurrencyExact, formatDateShort } from '../../utils/formatters.js';
import StatusBadge from '../common/StatusBadge.jsx';

export default function ReservationsTable({
  reservations,
  statusFilter,
  onStatusFilterChange,
  onSelectReservation,
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
          Solicitudes Recibidas ({reservations.length})
        </h2>

        <select
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
          aria-label="Filtrar solicitudes por estado"
          className="text-xs sm:text-sm font-medium bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
        >
          <option value="">Todos los estados</option>
          {RESERVATION_STATUSES.map((st) => (
            <option key={st.value} value={st.value}>
              {st.label}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <th className="py-3 px-4">Código</th>
              <th className="py-3 px-4">Cliente</th>
              <th className="py-3 px-4">Fecha Viaje</th>
              <th className="py-3 px-4">Servicios</th>
              <th className="py-3 px-4">Total Ref.</th>
              <th className="py-3 px-4">Estado</th>
              <th className="py-3 px-4 text-right">Detalle</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {reservations.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-slate-500">
                  No hay solicitudes registradas para este filtro.
                </td>
              </tr>
            ) : (
              reservations.map((res) => (
                <tr key={res.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-extrabold text-brand-900 whitespace-nowrap">
                    {res.code}
                  </td>

                  <td className="py-3 px-4">
                    <p className="font-bold text-slate-900">{res.client_name}</p>
                    <p className="text-xs text-slate-500">{res.client_phone}</p>
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap text-slate-700">
                    {formatDateShort(res.travel_date)}
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap text-slate-600">
                    {res.items?.length || 0} ítem(s)
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap font-bold text-slate-900">
                    {formatCurrencyExact(res.total_estimated)}
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    <StatusBadge status={res.status} />
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap text-right">
                    <button
                      type="button"
                      onClick={() => onSelectReservation(res)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-xs font-semibold text-slate-700"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Gestionar</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
