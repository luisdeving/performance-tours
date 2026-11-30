import { Link, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/common/ProtectedRoute.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { TripProvider } from './context/TripContext.jsx';
import AdminDashboardPage from './pages/AdminDashboardPage.jsx';
import AdminLoginPage from './pages/AdminLoginPage.jsx';
import HomePage from './pages/HomePage.jsx';
import TripCheckoutPage from './pages/TripCheckoutPage.jsx';

function NotFoundPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
      <span className="text-5xl font-extrabold text-brand-900 mb-2">404</span>
      <h1 className="text-xl font-bold text-slate-900 mb-2">
        Página no encontrada
      </h1>
      <p className="text-sm text-slate-600 mb-6 max-w-md">
        La ruta que intentas visitar no existe en Performance Tours.
      </p>
      <Link
        to="/"
        className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold transition-colors"
      >
        Ir al Catálogo Principal
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <TripProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/mi-viaje" element={<TripCheckoutPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </TripProvider>
    </AuthProvider>
  );
}
