import { Luggage } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import CategoryTabs from '../components/catalog/CategoryTabs.jsx';
import FilterBar from '../components/catalog/FilterBar.jsx';
import HeroSection from '../components/catalog/HeroSection.jsx';
import ServiceCard from '../components/catalog/ServiceCard.jsx';
import ServiceDetailModal from '../components/catalog/ServiceDetailModal.jsx';
import ErrorBanner from '../components/common/ErrorBanner.jsx';
import LoadingState, { EmptyState } from '../components/common/LoadingState.jsx';
import Footer from '../components/layout/Footer.jsx';
import Navbar from '../components/layout/Navbar.jsx';
import TripDrawer from '../components/trip/TripDrawer.jsx';
import { useTrip } from '../context/TripContext.jsx';
import { getServices } from '../services/catalogService.js';
import { formatCurrencyExact } from '../utils/formatters.js';

export default function HomePage() {
  const { addItem, totalItemsCount, totalEstimated, openDrawer } = useTrip();

  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [searchText, setSearchText] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [onlyFeatured, setOnlyFeatured] = useState(false);

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [detailService, setDetailService] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchText.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [searchText]);

  const fetchCatalog = useCallback(
    async (signal) => {
      setLoading(true);
      setError('');
      try {
        const data = await getServices(
          {
            category: selectedCategory,
            region: selectedRegion,
            search: debouncedSearch,
            featured: onlyFeatured,
          },
          { signal }
        );
        setServices(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(
            err.message || 'No se pudo cargar el catálogo de servicios.'
          );
        }
      } finally {
        setLoading(false);
      }
    },
    [selectedCategory, selectedRegion, debouncedSearch, onlyFeatured]
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchCatalog(controller.signal);
    return () => controller.abort();
  }, [fetchCatalog]);

  const hasActiveFilters = Boolean(
    selectedCategory || selectedRegion || searchText || onlyFeatured
  );

  const handleResetFilters = () => {
    setSelectedCategory('');
    setSelectedRegion('');
    setSearchText('');
    setDebouncedSearch('');
    setOnlyFeatured(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <HeroSection searchValue={searchText} onSearchChange={setSearchText} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <CategoryTabs
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <FilterBar
          selectedRegion={selectedRegion}
          onSelectRegion={setSelectedRegion}
          onlyFeatured={onlyFeatured}
          onToggleFeatured={() => setOnlyFeatured((prev) => !prev)}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={handleResetFilters}
          totalCount={services.length}
        />

        <ErrorBanner message={error} onRetry={() => fetchCatalog()} />

        {loading ? (
          <LoadingState message="Cargando experiencias turísticas..." />
        ) : services.length === 0 ? (
          <EmptyState
            title="No encontramos servicios con esos filtros"
            description="Prueba cambiando de categoría, región o limpiando tu búsqueda."
            action={
              hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition-colors"
                >
                  Ver todo el catálogo
                </button>
              )
            }
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onViewDetail={setDetailService}
                onAddToTrip={addItem}
              />
            ))}
          </div>
        )}
      </main>

      {totalItemsCount > 0 && (
        <div className="fixed bottom-4 left-4 right-4 sm:hidden z-30">
          <button
            type="button"
            onClick={openDrawer}
            className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-brand-900 text-white shadow-xl border border-brand-800"
          >
            <span className="inline-flex items-center gap-2 text-sm font-bold">
              <Luggage className="w-4 h-4 text-amber-400" />
              Mi Viaje ({totalItemsCount})
            </span>
            <span className="text-sm font-extrabold text-brand-100">
              Ref. {formatCurrencyExact(totalEstimated)}
            </span>
          </button>
        </div>
      )}

      <Footer />

      <ServiceDetailModal
        service={detailService}
        onClose={() => setDetailService(null)}
        onAddToTrip={addItem}
      />

      <TripDrawer />
    </div>
  );
}
