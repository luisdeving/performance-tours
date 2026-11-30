import {
  CheckCircle2,
  Info,
  MapPin,
  Minus,
  Plus,
  Star,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CATEGORY_MAP,
  FALLBACK_IMAGE_URL,
  REGION_MAP,
} from '../../config/constants.js';
import { formatUsdPrice } from '../../utils/formatters.js';
import CategoryIcon from '../common/CategoryIcon.jsx';

export default function ServiceDetailModal({ service, onClose, onAddToTrip }) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [service?.id]);

  useEffect(() => {
    if (!service) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  const categoryInfo = CATEGORY_MAP[service.category] || {
    label: service.category,
  };
  const regionInfo = REGION_MAP[service.region] || { label: service.region };

  const handleAdd = () => {
    onAddToTrip(service, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-detail-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-slate-100">
          <img
            src={service.image_url || FALLBACK_IMAGE_URL}
            alt={service.title}
            onError={(e) => {
              if (e.currentTarget.src !== FALLBACK_IMAGE_URL) {
                e.currentTarget.src = FALLBACK_IMAGE_URL;
              }
            }}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-slate-800 flex items-center justify-center shadow-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand-50 text-brand-800 text-xs font-semibold border border-brand-100">
                <CategoryIcon category={service.category} className="w-3.5 h-3.5" />
                {categoryInfo.label}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium">
                <MapPin className="w-3.5 h-3.5" />
                {service.destination} · {regionInfo.label}
              </span>
              {service.is_featured && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-xs font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  Destacado
                </span>
              )}
            </div>

            <h2
              id="service-detail-title"
              className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight"
            >
              {service.title}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            {service.description}
          </p>

          {service.includes && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Qué incluye
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {service.includes}
              </p>
            </div>
          )}

          <div className="bg-brand-50/70 border border-brand-100 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-brand-800 block">
                Tarifa referencial
              </span>
              <span className="text-2xl font-extrabold text-brand-900">
                {formatUsdPrice(service.price_reference, service.is_price_from)}
              </span>
            </div>
            <div className="flex items-start gap-2 text-xs text-slate-600 max-w-xs">
              <Info className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
              <span>
                Sin cobros en línea. El valor final se confirma según fechas y
                disponibilidad.
              </span>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex items-center justify-between sm:justify-start gap-3 bg-slate-100 rounded-xl px-3 py-2">
              <span className="text-xs font-semibold text-slate-600">
                Cantidad:
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 text-slate-700"
                  aria-label="Disminuir cantidad"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-bold text-slate-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(100, q + 1))}
                  className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 text-slate-700"
                  aria-label="Aumentar cantidad"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Agregar a mi solicitud</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
