import { Search, Sparkles } from 'lucide-react';

export default function HeroSection({ searchValue, onSearchChange }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-900 to-brand-700 text-white">
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, #14b8a6 0%, transparent 45%), radial-gradient(circle at 80% 70%, #f59e0b 0%, transparent 40%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-amber-300 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>8 categorías turísticas · Precios referenciales en USD</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-3">
            Diseña tu próximo viaje a la medida, sin pagos en línea
          </h1>

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-6 max-w-2xl">
            Explora hoteles, vuelos, cruceros, yates, tours, traslados,
            alquileres y restaurantes en Venezuela, Latinoamérica, el Caribe y
            Europa. Arma tu lista en <strong className="text-white">Mi Viaje</strong>{' '}
            y recibe atención personalizada de nuestros asesores.
          </p>

          <div className="relative max-w-xl">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar destino, hotel, yate, crucero o tour (ej. Los Roques, Madrid)..."
              className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 text-sm sm:text-base shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
              aria-label="Buscar servicios turísticos"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
