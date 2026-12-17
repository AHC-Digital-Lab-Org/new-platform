import { useRef } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router';
import ForbiddenPage from '@/pages/ForbiddenPage.jsx';
import { useAuth } from './AuthContext.jsx';
import { useAuthLocale } from './locale.js';

export function RequireAuth({ children }) {
  const { status, retry, logout, endReason } = useAuth();
  const location = useLocation();
  const { t } = useAuthLocale();
  // Si la sesión termina con la página ya abierta (o mientras se comprobaba), esta
  // redirección gana a la de quien cerró la sesión: tiene que llevar el motivo.
  const sawSession = useRef(false);
  if (status !== 'anonymous') sawSession.current = true;

  if (status === 'loading') {
    return (
      <p role="status" className="text-slate-500">
        {t('Comprobando tu sesión…')}
      </p>
    );
  }
  if (status === 'error') {
    return (
      <div role="alert" className="rounded-md border border-red-300 bg-red-50 p-4 text-red-800">
        <p>{t('No se pudo comprobar tu sesión. Revisa tu conexión.')}</p>
        <button
          type="button"
          onClick={retry}
          className="mt-2 rounded-md bg-emerald-700 px-3 py-1.5 text-sm font-medium text-white"
        >
          {t('Reintentar')}
        </button>
        <button
          type="button"
          onClick={() => logout('retry-login')}
          className="ml-3 mt-2 rounded-md px-3 py-1.5 text-sm font-medium underline"
        >
          {t('Ir a iniciar sesión')}
        </button>
      </div>
    );
  }
  if (status !== 'authenticated') {
    const reason = sawSession.current ? endReason : undefined;
    if (reason === 'logout') return <Navigate to="/" replace />;
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location,
          sessionExpired: reason === 'expired',
          loggedOutAll: reason === 'loggedOutAll',
        }}
      />
    );
  }
  return children ?? <Outlet />;
}

export function RequireRole({ roles, children }) {
  const { user } = useAuth();
  if (!roles.includes(user?.tipoUsuario)) return <ForbiddenPage />;
  return children ?? <Outlet />;
}
