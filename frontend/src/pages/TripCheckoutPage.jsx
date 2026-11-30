import { ArrowLeft, Luggage } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/layout/Footer.jsx';
import Navbar from '../components/layout/Navbar.jsx';
import ReservationForm from '../components/trip/ReservationForm.jsx';
import ReservationSuccess from '../components/trip/ReservationSuccess.jsx';
import TripDrawer from '../components/trip/TripDrawer.jsx';
import TripItemRow from '../components/trip/TripItemRow.jsx';
import { useTrip } from '../context/TripContext.jsx';
import { createReservation } from '../services/reservationService.js';
import { formatCurrencyExact } from '../utils/formatters.js';

export default function TripCheckoutPage() {
  const {
    items,
    totalEstimated,
    updateQuantity,
    removeItem,
    clearTrip,
  } = useTrip();

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [createdReservation, setCreatedReservation] = useState(null);

  const handleSubmitReservation = async (formValues) => {
    if (items.length === 0) {
      setError('Agrega al menos un servicio antes de enviar tu solicitud.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const reservation = await createReservation({
        ...formValues,
        items: items.map((item) => ({
          service_id: item.service_id,
          quantity: item.quantity,
        })),
      });
      setCreatedReservation(reservation);
      clearTrip();
    } catch (err) {
      const firstDetail = err.details?.[0]?.message;
      setError(
        firstDetail ||
          err.message ||
          'No fue posible registrar tu solicitud. Verifica los datos e intenta nuevamente.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {createdReservation ? (
          <ReservationSuccess reservation={createdReservation} />
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-700 hover:text-brand-900 mb-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Seguir explorando servicios</span>
                </Link>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Resumen de Mi Viaje
                </h1>
              </div>
            </div>

            {items.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 text-center max-w-xl mx-auto">
                <Luggage className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h2 className="text-lg font-bold text-slate-900 mb-1">
                  Aún no has agregado servicios a Mi Viaje
                </h2>
                <p className="text-sm text-slate-600 mb-5">
                  Selecciona hoteles, vuelos, yates, cruceros o tours desde el
                  catálogo para armar tu solicitud.
                </p>
                <Link
                  to="/"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold transition-colors"
                >
                  Explorar Catálogo
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <section className="lg:col-span-5 space-y-3">
                  <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
                    <h2 className="text-base font-extrabold text-slate-900">
                      Servicios seleccionados ({items.length})
                    </h2>
                    <div className="space-y-3">
                      {items.map((item) => (
                        <TripItemRow
                          key={item.service_id}
                          item={item}
                          onUpdateQuantity={updateQuantity}
                          onRemove={removeItem}
                        />
                      ))}
                    </div>

                    <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                      <span className="text-sm font-semibold text-slate-600">
                        Total referencial estimado:
                      </span>
                      <span className="text-xl font-extrabold text-brand-900">
                        {formatCurrencyExact(totalEstimated)}
                      </span>
                    </div>
                  </div>
                </section>

                <section className="lg:col-span-7">
                  <ReservationForm
                    onSubmit={handleSubmitReservation}
                    submitting={submitting}
                    errorMessage={error}
                    disabled={items.length === 0}
                  />
                </section>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
      <TripDrawer />
    </div>
  );
}
