export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-8">Servicios Disponibles</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Service cards will go here - FR-005 */}
        <div className="card">
          <p className="text-gray-600">Cargando servicios...</p>
        </div>
      </div>
    </div>
  );
}
