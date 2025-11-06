export default function MyServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Mis Servicios</h1>
        <a href="/contractor/services/new" className="btn btn-primary">
          Crear Servicio
        </a>
      </div>
      {/* List of contractor's services */}
      <div className="card">
        <p className="text-gray-600">Lista de servicios...</p>
      </div>
    </div>
  );
}
