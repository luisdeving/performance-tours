import { ClipboardList, Layers } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import ReservationDetailModal from '../components/admin/ReservationDetailModal.jsx';
import ReservationsTable from '../components/admin/ReservationsTable.jsx';
import ServiceFormModal from '../components/admin/ServiceFormModal.jsx';
import ServicesTable from '../components/admin/ServicesTable.jsx';
import ErrorBanner from '../components/common/ErrorBanner.jsx';
import LoadingState from '../components/common/LoadingState.jsx';
import AdminLayout from '../components/layout/AdminLayout.jsx';
import {
  createService,
  deleteService,
  getServices,
  updateService,
} from '../services/catalogService.js';
import {
  getReservations,
  updateReservationStatus,
} from '../services/reservationService.js';

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState('catalog');

  const [services, setServices] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [selectedReservation, setSelectedReservation] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [servicesData, reservationsData] = await Promise.all([
        getServices({ includeInactive: true }, { auth: true }),
        getReservations(statusFilter),
      ]);
      setServices(servicesData);
      setReservations(reservationsData);
    } catch (err) {
      setError(err.message || 'No se pudieron cargar los datos del panel.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const showNotice = (msg) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 4000);
  };

  const handleSaveService = async (payload) => {
    if (editingService) {
      await updateService(editingService.id, payload);
      showNotice('Servicio actualizado correctamente.');
    } else {
      await createService(payload);
      showNotice('Servicio creado correctamente.');
    }
    await loadData();
  };

  const handleToggleActive = async (service) => {
    try {
      await updateService(service.id, { is_active: !service.is_active });
      showNotice(
        service.is_active
          ? 'Servicio pausado en el catálogo público.'
          : 'Servicio reactivado en el catálogo público.'
      );
      await loadData();
    } catch (err) {
      setError(err.message || 'No se pudo cambiar el estado del servicio.');
    }
  };

  const handleDeleteService = async (service) => {
    const confirmed = window.confirm(
      `¿Deseas eliminar "${service.title}"? Si tiene solicitudes asociadas se desactivará lógicamente para conservar el historial.`
    );
    if (!confirmed) return;

    try {
      const response = await deleteService(service.id);
      showNotice(response.message || 'Operación completada.');
      await loadData();
    } catch (err) {
      setError(err.message || 'No se pudo eliminar el servicio.');
    }
  };

  const handleUpdateReservationStatus = async (id, status) => {
    await updateReservationStatus(id, status);
    showNotice(`Estado de solicitud actualizado a ${status}.`);
    await loadData();
  };

  const activeServicesCount = services.filter((s) => s.is_active).length;
  const pendingCount = reservations.filter(
    (r) => r.status === 'PENDIENTE'
  ).length;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <span className="text-xs font-semibold text-slate-500">
              Servicios Activos
            </span>
            <p className="text-2xl font-extrabold text-brand-900 mt-1">
              {activeServicesCount}{' '}
              <span className="text-sm font-medium text-slate-400">
                / {services.length} total
              </span>
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <span className="text-xs font-semibold text-slate-500">
              Solicitudes Totales
            </span>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">
              {reservations.length}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <span className="text-xs font-semibold text-slate-500">
              Pendientes por Atender
            </span>
            <p className="text-2xl font-extrabold text-amber-600 mt-1">
              {pendingCount}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('catalog')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
              activeTab === 'catalog'
                ? 'bg-brand-900 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Gestión de Catálogo</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('reservations')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
              activeTab === 'reservations'
                ? 'bg-brand-900 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            <span>Solicitudes Recibidas</span>
          </button>
        </div>

        {feedback && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl px-4 py-3 text-sm font-semibold">
            {feedback}
          </div>
        )}

        <ErrorBanner message={error} onRetry={loadData} />

        {loading ? (
          <LoadingState message="Cargando panel de administración..." />
        ) : activeTab === 'catalog' ? (
          <ServicesTable
            services={services}
            categoryFilter={categoryFilter}
            onCategoryFilterChange={setCategoryFilter}
            onCreateNew={() => {
              setEditingService(null);
              setIsServiceModalOpen(true);
            }}
            onEdit={(service) => {
              setEditingService(service);
              setIsServiceModalOpen(true);
            }}
            onToggleActive={handleToggleActive}
            onDelete={handleDeleteService}
          />
        ) : (
          <ReservationsTable
            reservations={reservations}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            onSelectReservation={setSelectedReservation}
          />
        )}
      </div>

      <ServiceFormModal
        isOpen={isServiceModalOpen}
        initialService={editingService}
        onClose={() => setIsServiceModalOpen(false)}
        onSave={handleSaveService}
      />

      <ReservationDetailModal
        reservation={selectedReservation}
        onClose={() => setSelectedReservation(null)}
        onUpdateStatus={handleUpdateReservationStatus}
      />
    </AdminLayout>
  );
}
