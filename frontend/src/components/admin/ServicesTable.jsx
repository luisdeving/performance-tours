import { Eye, EyeOff, Pencil, Plus, Trash2 } from 'lucide-react';
import {
  CATEGORIES,
  CATEGORY_MAP,
  FALLBACK_IMAGE_URL,
  REGION_MAP,
} from '../../config/constants.js';
import { formatUsdPrice } from '../../utils/formatters.js';

export default function ServicesTable({
  services,
  categoryFilter,
  onCategoryFilterChange,
  onCreateNew,
  onEdit,
  onToggleActive,
  onDelete,
}) {
  const filteredServices = categoryFilter
    ? services.filter((s) => s.category === categoryFilter)
    : services;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
            Catálogo de Servicios ({filteredServices.length})
          </h2>

          <select
            value={categoryFilter}
            onChange={(e) => onCategoryFilterChange(e.target.value)}
            aria-label="Filtrar servicios por categoría"
            className="text-xs sm:text-sm font-medium bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="">Todas las categorías</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={onCreateNew}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Nuevo Servicio</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <th className="py-3 px-4">Servicio</th>
              <th className="py-3 px-4">Categoría / Región</th>
              <th className="py-3 px-4">Precio Ref.</th>
              <th className="py-3 px-4">Estado</th>
              <th className="py-3 px-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filteredServices.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-slate-500">
                  No hay servicios registrados en esta vista.
                </td>
              </tr>
            ) : (
              filteredServices.map((service) => (
                <tr key={service.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3 min-w-[220px]">
                      <img
                        src={service.image_url || FALLBACK_IMAGE_URL}
                        alt={service.title}
                        onError={(e) => {
                          if (e.currentTarget.src !== FALLBACK_IMAGE_URL) {
                            e.currentTarget.src = FALLBACK_IMAGE_URL;
                          }
                        }}
                        className="w-12 h-10 rounded-lg object-cover bg-slate-100 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-slate-900 truncate max-w-[260px]">
                          {service.title}
                        </p>
                        <p className="text-xs text-slate-500 truncate max-w-[260px]">
                          {service.destination}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="font-semibold text-slate-800 block text-xs">
                      {CATEGORY_MAP[service.category]?.label || service.category}
                    </span>
                    <span className="text-xs text-slate-500">
                      {REGION_MAP[service.region]?.label || service.region}
                    </span>
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap font-bold text-brand-900">
                    {formatUsdPrice(
                      service.price_reference,
                      service.is_price_from
                    )}
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                        service.is_active
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}
                    >
                      {service.is_active ? 'Activo' : 'Pausado'}
                    </span>
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onToggleActive(service)}
                        title={
                          service.is_active
                            ? 'Pausar en catálogo público'
                            : 'Activar en catálogo público'
                        }
                        className="p-2 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600"
                      >
                        {service.is_active ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4 text-emerald-600" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onEdit(service)}
                        title="Editar servicio"
                        className="p-2 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(service)}
                        title="Eliminar o desactivar"
                        className="p-2 rounded-lg border border-slate-200 hover:bg-rose-50 hover:border-rose-200 text-rose-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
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
