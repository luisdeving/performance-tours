import { ArrowRight, Luggage, ShieldCheck, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTrip } from '../../context/TripContext.jsx';
import { formatCurrencyExact } from '../../utils/formatters.js';
import TripItemRow from './TripItemRow.jsx';

export default function TripDrawer() {
  const {
    items,
    totalItemsCount,
    totalEstimated,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearTrip,
  } = useTrip();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isDrawerOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const handleGoToCheckout = () => {
    closeDrawer();
    navigate('/mi-viaje');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Resumen de Mi Viaje"
      onClick={closeDrawer}
    >
      <aside
        className="bg-slate-50 w-full max-w-md h-full flex flex-col shadow-2xl border-l border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-white px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center">
              <Luggage className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                Mi Viaje ({totalItemsCount})
              </h2>
              <p className="text-xs text-slate-500">
                Armador de solicitud referencial
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Cerrar Mi Viaje"
            className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-8 text-center my-8">
              <Luggage className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-sm font-bold text-slate-800 mb-1">
                Tu lista está vacía
              </p>
              <p className="text-xs text-slate-500 leading-relaxed">
                Explora nuestras 8 categorías y agrega hoteles, vuelos, yates o
                tours para cotizar tu viaje completo.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <TripItemRow
                key={item.service_id}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeItem}
              />
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="bg-white border-t border-slate-200 p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-600">
                Subtotal referencial estimado:
              </span>
              <span className="text-xl font-extrabold text-brand-900">
                {formatCurrencyExact(totalEstimated)}
              </span>
            </div>

            <div className="flex items-start gap-2 bg-emerald-50 border border-emerald-100 rounded-xl p-3 text-xs text-emerald-800">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>Cero pagos en línea:</strong> al continuar solo envías tu
                solicitud para recibir asesoría y confirmación.
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={clearTrip}
                className="px-3 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-semibold inline-flex items-center gap-1"
                title="Vaciar lista"
              >
                <Trash2 className="w-4 h-4" />
                <span>Vaciar</span>
              </button>

              <button
                type="button"
                onClick={handleGoToCheckout}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-sm transition-colors"
              >
                <span>Completar Solicitud</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
