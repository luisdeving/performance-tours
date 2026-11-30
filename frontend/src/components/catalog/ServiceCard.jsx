import { Check, Eye, MapPin, Plus, Star } from 'lucide-react';
import { useState } from 'react';
import {
  CATEGORY_MAP,
  FALLBACK_IMAGE_URL,
  REGION_MAP,
} from '../../config/constants.js';
import { formatUsdPrice } from '../../utils/formatters.js';
import CategoryIcon from '../common/CategoryIcon.jsx';

export default function ServiceCard({ service, onViewDetail, onAddToTrip }) {
  const [justAdded, setJustAdded] = useState(false);

  const categoryInfo = CATEGORY_MAP[service.category] || {
    label: service.category,
  };
  const regionInfo = REGION_MAP[service.region] || { label: service.region };

  const handleQuickAdd = () => {
    onAddToTrip(service, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
      <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
        <img
          src={service.image_url || FALLBACK_IMAGE_URL}
          alt={service.title}
          loading="lazy"
          onError={(e) => {
            if (e.currentTarget.src !== FALLBACK_IMAGE_URL) {
              e.currentTarget.src = FALLBACK_IMAGE_URL;
            }
          }}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />

        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur text-brand-900 text-xs font-semibold shadow-sm">
            <CategoryIcon category={service.category} className="w-3.5 h-3.5 text-brand-600" />
            {categoryInfo.label}
          </span>
        </div>

        {service.is_featured && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-400 text-amber-950 text-xs font-bold shadow-sm">
            <Star className="w-3.5 h-3.5 fill-amber-950" />
            Destacado
          </span>
        )}
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-brand-700 mb-1.5">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{service.destination}</span>
            <span className="text-slate-300">·</span>
            <span className="text-slate-500 shrink-0">{regionInfo.label}</span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug line-clamp-2 mb-2">
            {service.title}
          </h3>

          <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
            {service.description}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex flex-col gap-3">
          <div>
            <span className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 block">
              Precio referencial
            </span>
            <span className="text-lg font-extrabold text-brand-900">
              {formatUsdPrice(service.price_reference, service.is_price_from)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onViewDetail(service)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold transition-colors"
            >
              <Eye className="w-4 h-4" />
              <span>Ver detalle</span>
            </button>

            <button
              type="button"
              onClick={handleQuickAdd}
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                justAdded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-brand-600 hover:bg-brand-700 text-white'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Agregado</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Agregar</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
