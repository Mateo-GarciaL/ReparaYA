export default function BookingSuccessPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="card text-center">
        <div className="text-green-500 text-5xl mb-4">✓</div>
        <h1 className="text-3xl font-bold mb-4">¡Reserva Exitosa!</h1>
        <p className="text-gray-600 mb-6">
          Tu pago ha sido procesado y tu reserva ha sido confirmada.
        </p>
        <a href="/reservations" className="btn btn-primary">
          Ver Mis Reservas
        </a>
      </div>
    </div>
  );
}
