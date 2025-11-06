import { Link } from 'react-router-dom';
import { useAuth } from '@hooks/useAuth';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-primary-600">
              ReparaYa
            </Link>
            <div className="hidden md:flex ml-10 space-x-8">
              <Link to="/services" className="text-gray-700 hover:text-primary-600">
                Servicios
              </Link>
              {isAuthenticated && user?.role === 'CONTRACTOR' && (
                <Link to="/contractor/services" className="text-gray-700 hover:text-primary-600">
                  Mis Servicios
                </Link>
              )}
              {isAuthenticated && (
                <Link to="/reservations" className="text-gray-700 hover:text-primary-600">
                  Mis Reservas
                </Link>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <Link to="/profile" className="text-gray-700 hover:text-primary-600">
                  {user?.name}
                </Link>
                <button
                  onClick={logout}
                  className="btn btn-secondary"
                >
                  Cerrar Sesión
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary">
                  Iniciar Sesión
                </Link>
                <Link to="/register" className="btn btn-primary">
                  Registrarse
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
