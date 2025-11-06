import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { authService } from '@services/authService';

export default function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('loading');
  const token = searchParams.get('token');

  useEffect(() => {
    if (token) {
      authService
        .verifyEmail(token)
        .then(() => setStatus('success'))
        .catch(() => setStatus('error'));
    } else {
      setStatus('error');
    }
  }, [token]);

  return (
    <div className="card text-center">
      {status === 'loading' && (
        <>
          <h2 className="text-2xl font-bold mb-4">Verificando Email...</h2>
          <p className="text-gray-600">Por favor espera un momento</p>
        </>
      )}

      {status === 'success' && (
        <>
          <div className="text-green-500 text-5xl mb-4">✓</div>
          <h2 className="text-2xl font-bold mb-4">¡Email Verificado!</h2>
          <p className="text-gray-600 mb-6">Tu cuenta ha sido verificada exitosamente.</p>
          <Link to="/login" className="btn btn-primary">
            Iniciar Sesión
          </Link>
        </>
      )}

      {status === 'error' && (
        <>
          <div className="text-red-500 text-5xl mb-4">✕</div>
          <h2 className="text-2xl font-bold mb-4">Error de Verificación</h2>
          <p className="text-gray-600 mb-6">
            El enlace de verificación es inválido o ha expirado.
          </p>
          <Link to="/login" className="btn btn-secondary">
            Volver a Inicio
          </Link>
        </>
      )}
    </div>
  );
}
