import { Compass, MessageCircle, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const whatsappPhone = (
    import.meta.env.VITE_AGENCY_WHATSAPP || '584120000000'
  ).replace(/[^\d]/g, '');

  return (
    <footer className="bg-brand-950 text-slate-300 mt-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 text-white mb-3">
            <Compass className="w-5 h-5 text-brand-500" />
            <span className="font-bold text-lg">Performance Tours</span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Agencia de viajes especializada en experiencias nacionales en
            Venezuela, Latinoamérica, el Caribe y Europa. Planifica tu itinerario
            con asesoría humana personalizada.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
            Información Importante
          </h3>
          <div className="flex items-start gap-2.5 text-sm text-slate-400 leading-relaxed">
            <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <p>
              Todos los montos mostrados son{' '}
              <strong className="text-slate-200">
                precios referenciales en USD
              </strong>{' '}
              sujetos a disponibilidad y confirmación de nuestros asesores. No
              realizamos cobros ni solicitamos tarjetas bancarias en línea.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
              Atención Directa
            </h3>
            <a
              href={`https://wa.me/${whatsappPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Contactar por WhatsApp
            </a>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-500 pt-4 border-t border-slate-800">
            <span>© {new Date().getFullYear()} Performance Tours</span>
            <Link to="/admin" className="hover:text-slate-300 transition-colors">
              Acceso Administración
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
