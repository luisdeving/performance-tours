import { Calendar, Loader2, Send, ShieldCheck, Users } from 'lucide-react';
import { useState } from 'react';
import ErrorBanner from '../common/ErrorBanner.jsx';

export default function ReservationForm({
  onSubmit,
  submitting,
  errorMessage,
  disabled,
}) {
  const todayIso = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    client_name: '',
    client_phone: '',
    client_email: '',
    travel_date: '',
    adults: 2,
    children: 0,
    notes: '',
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      adults: Number(form.adults) || 1,
      children: Math.max(0, Number(form.children) || 0),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5"
    >
      <div>
        <h2 className="text-lg font-extrabold text-slate-900">
          Datos de Contacto y Viaje
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Completa tu información para registrar la solicitud y recibir atención
          personalizada.
        </p>
      </div>

      <ErrorBanner message={errorMessage} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label
            htmlFor="client_name"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Nombre y Apellido *
          </label>
          <input
            id="client_name"
            name="client_name"
            type="text"
            required
            minLength={2}
            value={form.client_name}
            onChange={(e) => handleChange('client_name', e.target.value)}
            placeholder="Ej. María Fernanda Pérez"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="client_phone"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Teléfono / WhatsApp *
          </label>
          <input
            id="client_phone"
            name="client_phone"
            type="tel"
            required
            minLength={6}
            value={form.client_phone}
            onChange={(e) => handleChange('client_phone', e.target.value)}
            placeholder="Ej. +58 412 1234567"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="client_email"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Correo electrónico (opcional)
          </label>
          <input
            id="client_email"
            name="client_email"
            type="email"
            value={form.client_email}
            onChange={(e) => handleChange('client_email', e.target.value)}
            placeholder="correo@ejemplo.com"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="travel_date"
            className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1"
          >
            <Calendar className="w-3.5 h-3.5 text-brand-600" />
            <span>Fecha tentativa de viaje *</span>
          </label>
          <input
            id="travel_date"
            name="travel_date"
            type="date"
            required
            min={todayIso}
            value={form.travel_date}
            onChange={(e) => handleChange('travel_date', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="adults"
              className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1"
            >
              <Users className="w-3.5 h-3.5 text-brand-600" />
              <span>Adultos *</span>
            </label>
            <input
              id="adults"
              name="adults"
              type="number"
              min={1}
              max={100}
              required
              value={form.adults}
              onChange={(e) => handleChange('adults', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="children"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Niños
            </label>
            <input
              id="children"
              name="children"
              type="number"
              min={0}
              max={100}
              value={form.children}
              onChange={(e) => handleChange('children', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="notes"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Notas o requerimientos especiales
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            value={form.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            placeholder="Ej. Preferencia de vuelos matutinos, habitación con vista al mar, celebración especial..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm resize-y"
          />
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-slate-600">
        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
        <span>
          Esta solicitud <strong>no genera cobros ni pide datos de tarjeta</strong>.
          Un asesor de Performance Tours confirmará disponibilidad y tarifa final
          en USD contigo.
        </span>
      </div>

      <button
        type="submit"
        disabled={submitting || disabled}
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm sm:text-base shadow-sm transition-colors"
      >
        {submitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Registrando solicitud...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Enviar Solicitud de Reserva</span>
          </>
        )}
      </button>
    </form>
  );
}
