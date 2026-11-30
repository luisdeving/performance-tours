import { Compass, Luggage, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTrip } from '../../context/TripContext.jsx';

export default function Navbar() {
  const { totalItemsCount, openDrawer } = useTrip();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-3">
        <Link
          to="/"
          className="flex items-center gap-2 sm:gap-2.5 text-brand-900 hover:opacity-90 transition-opacity min-w-0"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-brand-600 to-brand-900 text-white flex items-center justify-center shrink-0 shadow-sm">
            <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <span className="font-extrabold text-[15px] sm:text-lg tracking-tight block leading-none whitespace-nowrap">
              Performance Tours
            </span>
            <span className="text-[11px] font-medium text-slate-500 hidden sm:block">
              Catálogo y Solicitud de Viajes
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 p-2 sm:px-2.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium text-slate-600 hover:text-brand-900 hover:bg-slate-100 transition-colors"
            title="Panel Administrativo"
            aria-label="Panel Administrativo"
          >
            <ShieldCheck className="w-4 h-4" />
            <span className="hidden sm:inline">Admin</span>
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-xl bg-brand-900 hover:bg-brand-950 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
            aria-label="Abrir resumen de Mi Viaje"
          >
            <Luggage className="w-4 h-4 text-amber-400" />
            <span>Mi Viaje</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-brand-500 text-white text-xs font-bold">
              {totalItemsCount}
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
}
