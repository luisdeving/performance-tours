import { Globe, RotateCcw, Star } from 'lucide-react';
import { REGIONS } from '../../config/constants.js';

export default function FilterBar({
  selectedRegion,
  onSelectRegion,
  onlyFeatured,
  onToggleFeatured,
  hasActiveFilters,
  onResetFilters,
  totalCount,
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-brand-600 shrink-0" />
          <label htmlFor="region-filter" className="sr-only">
            Filtrar por región
          </label>
          <select
            id="region-filter"
            value={selectedRegion}
            onChange={(e) => onSelectRegion(e.target.value)}
            className="text-xs sm:text-sm font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="">Todas las regiones</option>
            {REGIONS.map((region) => (
              <option key={region.value} value={region.value}>
                {region.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={onToggleFeatured}
          aria-pressed={onlyFeatured}
          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors ${
            onlyFeatured
              ? 'bg-amber-50 text-amber-800 border-amber-300'
              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
          }`}
        >
          <Star
            className={`w-4 h-4 ${
              onlyFeatured ? 'fill-amber-400 text-amber-500' : 'text-slate-400'
            }`}
          />
          <span>Destacados</span>
        </button>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Limpiar filtros</span>
          </button>
        )}
      </div>

      <p className="text-xs sm:text-sm text-slate-500 font-medium">
        {totalCount === 1
          ? '1 servicio disponible'
          : `${totalCount} servicios disponibles`}
      </p>
    </div>
  );
}
