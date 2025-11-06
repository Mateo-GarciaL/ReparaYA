import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@context/AuthContext';
import { useAuth } from '@hooks/useAuth';

// Layouts
import MainLayout from '@components/layout/MainLayout';
import AuthLayout from '@components/layout/AuthLayout';

// Public pages
import HomePage from '@pages/HomePage';
import LoginPage from '@pages/auth/LoginPage';
import RegisterPage from '@pages/auth/RegisterPage';
import VerifyEmailPage from '@pages/auth/VerifyEmailPage';

// Service pages
import ServicesPage from '@pages/services/ServicesPage';
import ServiceDetailPage from '@pages/services/ServiceDetailPage';
import ServiceSearchPage from '@pages/services/ServiceSearchPage';

// User pages
import ProfilePage from '@pages/profile/ProfilePage';
import ContractorProfilePage from '@pages/profile/ContractorProfilePage';

// Contractor pages
import CreateServicePage from '@pages/contractor/CreateServicePage';
import EditServicePage from '@pages/contractor/EditServicePage';
import MyServicesPage from '@pages/contractor/MyServicesPage';

// Reservation pages
import BookServicePage from '@pages/reservations/BookServicePage';
import ReservationDetailPage from '@pages/reservations/ReservationDetailPage';
import MyReservationsPage from '@pages/reservations/MyReservationsPage';
import BookingSuccessPage from '@pages/reservations/BookingSuccessPage';
import BookingCancelPage from '@pages/reservations/BookingCancelPage';

// Admin pages
import AdminDashboard from '@pages/admin/AdminDashboard';
import AdminUsers from '@pages/admin/AdminUsers';
import AdminReviews from '@pages/admin/AdminReviews';
import AdminDisputes from '@pages/admin/AdminDisputes';

// 404
import NotFoundPage from '@pages/NotFoundPage';

// Protected route component
function ProtectedRoute({ children, roles = [] }) {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (roles.length > 0 && !roles.includes(user?.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="top-right" />
        <Routes>
          {/* Public routes */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/search" element={<ServiceSearchPage />} />
            <Route path="/services/:id" element={<ServiceDetailPage />} />
          </Route>

          {/* Auth routes */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/verify-email" element={<VerifyEmailPage />} />
          </Route>

          {/* Protected user routes */}
          <Route element={<MainLayout />}>
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile/contractor"
              element={
                <ProtectedRoute roles={['CONTRACTOR']}>
                  <ContractorProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/reservations"
              element={
                <ProtectedRoute>
                  <MyReservationsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/reservations/:id"
              element={
                <ProtectedRoute>
                  <ReservationDetailPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/services/:id/book"
              element={
                <ProtectedRoute roles={['CLIENT']}>
                  <BookServicePage />
                </ProtectedRoute>
              }
            />
            <Route path="/booking/success" element={<BookingSuccessPage />} />
            <Route path="/booking/cancel" element={<BookingCancelPage />} />
          </Route>

          {/* Contractor routes */}
          <Route element={<MainLayout />}>
            <Route
              path="/contractor/services"
              element={
                <ProtectedRoute roles={['CONTRACTOR']}>
                  <MyServicesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/contractor/services/new"
              element={
                <ProtectedRoute roles={['CONTRACTOR']}>
                  <CreateServicePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/contractor/services/:id/edit"
              element={
                <ProtectedRoute roles={['CONTRACTOR']}>
                  <EditServicePage />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* Admin routes */}
          <Route element={<MainLayout />}>
            <Route
              path="/admin"
              element={
                <ProtectedRoute roles={['ADMIN']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <ProtectedRoute roles={['ADMIN']}>
                  <AdminUsers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/reviews"
              element={
                <ProtectedRoute roles={['ADMIN']}>
                  <AdminReviews />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/disputes"
              element={
                <ProtectedRoute roles={['ADMIN']}>
                  <AdminDisputes />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
