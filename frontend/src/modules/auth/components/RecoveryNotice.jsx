import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { useAuthLocale } from '../locale.js';

export default function RecoveryNotice({ remaining, to }) {
  const { t } = useAuthLocale();
  const heading = useRef(null);

  useEffect(() => {
    heading.current?.focus();
  }, []);

  const message =
    remaining === 0
      ? t('Has usado tu último código de recuperación. Genera códigos nuevos cuanto antes: si pierdes el acceso a tu app de autenticación, no podrás entrar.')
      : t(
          remaining === 1
            ? 'Te queda {count} código de recuperación sin usar.'
            : 'Te quedan {count} códigos de recuperación sin usar.',
          { count: String(remaining) },
        );

  return (
    <section className="mx-auto max-w-md rounded-lg border border-amber-300 bg-amber-50 p-6 shadow-sm">
      <h1
        ref={heading}
        tabIndex={-1}
        className="text-2xl font-bold text-amber-950 outline-none"
      >
        {t('Has entrado con un código de recuperación')}
      </h1>
      <p role="status" className="mt-3 text-amber-900">
        {message}
      </p>
      <p className="mt-2 text-sm text-amber-900">
        {t('Cada código solo sirve una vez. Puedes generar códigos nuevos desde la sección de seguridad de tu cuenta.')}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <Link
          to={to}
          replace
          className="rounded-md bg-emerald-700 px-4 py-2 font-medium text-white"
        >
          {t('Continuar')}
        </Link>
        <Link
          to="/security"
          replace
          className="text-emerald-700 underline"
        >
          {t('Ir a seguridad para generar códigos nuevos')}
        </Link>
      </div>
    </section>
  );
}
