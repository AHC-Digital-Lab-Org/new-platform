import { Link } from 'react-router';
import { useAuthLocale } from '@/modules/auth/locale.js';

const content = {
  401: {
    title: 'Acceso no autorizado',
    description: 'Inicia sesión para continuar.',
    action: 'Ir a iniciar sesión',
    href: '/login',
    secondary: 'Volver al inicio',
  },
  403: {
    title: 'Acceso denegado',
    description: 'No tienes permisos para ver esta página.',
    action: 'Volver al inicio',
    href: '/',
  },
  404: {
    title: 'Página no encontrada',
    description: 'No encontramos la página que buscas.',
    action: 'Volver a la página de inicio',
    href: '/',
  },
  502: {
    title: 'El servicio no está disponible ahora',
    serviceTitle: '{service} no está disponible ahora',
    description:
      'El servicio no puede responder en este momento. Inténtalo de nuevo dentro de unos instantes.',
    action: 'Volver al inicio',
    href: '/',
    retry: 'Intentar de nuevo',
    secondary: 'Ir a la página de inicio',
  },
};

export default function ErrorStatusPage({ status, onRetry, service }) {
  const { t } = useAuthLocale();
  const page = content[status];
  const title =
    service && page.serviceTitle ? t(page.serviceTitle, { service }) : t(page.title);

  return (
    <section
      role={status === 404 ? 'status' : 'alert'}
      className="mx-auto grid min-h-[55vh] max-w-3xl place-items-center py-10"
    >
      <div className="w-full rounded-3xl border border-line bg-white p-8 text-center shadow-xl shadow-brand-title/10 sm:p-12">
        <div
          aria-hidden="true"
          className="mx-auto grid size-24 place-items-center rounded-[2rem] bg-soft text-4xl font-black text-brand-dark ring-8 ring-paper sm:size-28 sm:text-5xl"
        >
          {status}
        </div>
        <p className="mt-8 text-xs font-bold uppercase tracking-[0.24em] text-brand-title">
          AHC · {status}
        </p>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-base text-brand-title sm:text-lg">
          {t(page.description)}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {onRetry ? (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-dark px-5 py-2.5 font-semibold text-white shadow-md shadow-brand-dark/20 transition hover:bg-brand-title focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="size-4"
              >
                <path d="M20 7v5h-5M4 17v-5h5" />
                <path d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2" />
              </svg>
              {t(page.retry)}
            </button>
          ) : (
            <Link
              to={page.href}
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-dark px-5 py-2.5 font-semibold text-white shadow-md shadow-brand-dark/20 transition hover:bg-brand-title focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
            >
              {t(page.action)}
            </Link>
          )}
          {page.secondary && (
            <Link
              to="/"
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-line bg-paper px-5 py-2.5 font-semibold text-ink transition hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
            >
              {t(page.secondary)}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
