import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Encuentra Contratistas Confiables en Guadalajara
          </h1>
          <p className="text-xl mb-8">
            Servicios verificados de plomería, electricidad, carpintería y más
          </p>
          <Link to="/services" className="btn bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-3">
            Explorar Servicios
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">¿Por qué ReparaYa?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="text-4xl mb-4">✓</div>
              <h3 className="text-xl font-semibold mb-2">Contratistas Verificados</h3>
              <p className="text-gray-600">Todos nuestros profesionales están verificados y calificados</p>
            </div>
            <div className="card text-center">
              <div className="text-4xl mb-4">💳</div>
              <h3 className="text-xl font-semibold mb-2">Pagos Seguros</h3>
              <p className="text-gray-600">Procesamos pagos de forma segura con Stripe</p>
            </div>
            <div className="card text-center">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="text-xl font-semibold mb-2">Reseñas Verificadas</h3>
              <p className="text-gray-600">Lee opiniones reales de clientes verificados</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">¿Eres Contratista?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Únete a ReparaYa y conecta con clientes en tu área
          </p>
          <Link to="/register" className="btn btn-primary text-lg px-8 py-3">
            Registrarse como Contratista
          </Link>
        </div>
      </section>
    </div>
  );
}
