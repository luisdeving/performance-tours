import { Minus, Plus, Trash2 } from 'lucide-react';
import { CATEGORY_MAP, FALLBACK_IMAGE_URL } from '../../config/constants.js';
import { formatCurrencyExact, formatUsdPrice } from '../../utils/formatters.js';

export default function TripItemRow({ item, onUpdateQuantity, onRemove }) {
  const { service, quantity } = item;
  const categoryLabel =
    CATEGORY_MAP[service?.category]?.label || service?.category || 'Servicio';
  const unitPrice = Number(service?.price_reference || 0);
  const subtotal = unitPrice * quantity;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 sm:p-4 flex gap-3">
      <img
        src={service?.image_url || FALLBACK_IMAGE_URL}
        alt={service?.title || 'Servicio'}
        onError={(e) => {
          if (e.currentTarget.src !== FALLBACK_IMAGE_URL) {
            e.currentTarget.src = FALLBACK_IMAGE_URL;
          }
        }}
        className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover shrink-0 bg-slate-100"
      />

      <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-700 block">
              {categoryLabel}
            </span>
            <h4 className="text-sm font-bold text-slate-900 truncate">
              {service?.title}
            </h4>
            <p className="text-xs text-slate-500 truncate">
              {service?.destination} ·{' '}
              {formatUsdPrice(unitPrice, service?.is_price_from)}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onRemove(item.service_id)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0"
            aria-label={`Eliminar ${service?.title}`}
            title="Eliminar servicio"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="inline-flex items-center gap-1.5 bg-slate-100 rounded-lg p-1">
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.service_id, quantity - 1)}
              className="w-6 h-6 rounded bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50"
              aria-label="Reducir cantidad"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-6 text-center text-xs font-bold text-slate-900">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.service_id, quantity + 1)}
              className="w-6 h-6 rounded bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50"
              aria-label="Aumentar cantidad"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <span className="text-xs sm:text-sm font-bold text-brand-900">
            {formatCurrencyExact(subtotal)}
          </span>
        </div>
      </div>
    </div>
  );
}
