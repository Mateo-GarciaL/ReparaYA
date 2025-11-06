export default function BookingCancelPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="card text-center">
        <div className="text-yellow-500 text-5xl mb-4">⚠</div>
        <h1 className="text-3xl font-bold mb-4">Reserva Cancelada</h1>
        <p className="text-gray-600 mb-6">
          No se realizó el pago. Puedes intentar de nuevo cuando estés listo.
        </p>
        <a href="/services" className="btn btn-primary">
          Volver a Servicios
        </a>
      </div>
    </div>
  );
}
