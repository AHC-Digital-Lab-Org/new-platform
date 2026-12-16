import { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import ErrorStatusPage from '@/pages/ErrorStatusPage.jsx';
import { useFetch } from '@/shared/hooks/useFetch.js';
import { getGesto } from '../api.js';
import BotonPlan from '../components/BotonPlan.jsx';
import { Cargando, ErrorCarga, Vacio } from '../components/Estados.jsx';
import Icono from '../components/Icono.jsx';
import { capitalizar, formatRango, sinNumero } from '../format.js';
import { usePlanGestos } from '../usePlanGestos.js';

function Dato({ nombre, children }) {
  return (
    <div className="flex justify-between gap-4 border-t border-line py-2">
      <dt className="text-brand-title">{nombre}</dt>
      <dd className="text-right font-semibold">{children}</dd>
    </div>
  );
}

export default function GestoPage() {
  const { codigo } = useParams();
  const location = useLocation();
  const [retry, setRetry] = useState(0);
  const { data: gesto, error, loading } = useFetch(() => getGesto(codigo), [codigo, retry]);
  const plan = usePlanGestos();
  const reintentar = () => setRetry((actual) => actual + 1);
  // Conserva los filtros del catálogo al volver.
  const catalogo = `/ecogestos${location.state?.busqueda ?? ''}`;

  if (!loading && error?.status === 502) {
    return <ErrorStatusPage status={502} service="Ecogestos" onRetry={reintentar} />;
  }

  const rango = gesto && formatRango(gesto.impactoMinKg, gesto.impactoMaxKg);

  return (
    <section>
      <Link to={catalogo} className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-dark underline">
        ← Volver al catálogo
      </Link>

      {loading && <Cargando>Cargando ficha…</Cargando>}
      {!loading && error?.status === 404 && (
        <Vacio titulo="No encontramos este EcoGesto">
          <p className="mt-1 text-brand-title">Puede que se haya retirado del catálogo.</p>
        </Vacio>
      )}
      {!loading && error && error.status !== 404 && <ErrorCarga error={error} onRetry={reintentar} />}

      {!loading && gesto && (
        <article className="mt-3 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
          <header className="rounded-2xl border border-line bg-white p-5 sm:p-7 lg:col-start-1">
            <p className="flex items-center gap-2 text-sm font-bold text-brand-title">
              <Icono nombre={gesto.icono} className="size-7 text-brand-dark" />
              {gesto.categoria} · {gesto.subcategoria}
            </p>
            <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">{gesto.nombre}</h1>
            <p className="mt-3 text-lg">{gesto.resumen}</p>
          </header>

          <aside aria-label="Impacto y datos" className="rounded-2xl border border-line bg-white p-5 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <h2 className="text-sm font-bold text-brand-title">Impacto estimado al año</h2>
            <p className="mt-1 text-2xl font-black text-brand-dark">{rango ?? 'Sin cifra estimada'}</p>
            <p className="mt-1 text-sm">{gesto.impactoTexto}</p>
            <dl className="mt-4 text-sm">
              <Dato nombre="Dificultad">{capitalizar(gesto.dificultad)}</Dato>
              <Dato nombre="Coste">{capitalizar(gesto.coste)}</Dato>
              <Dato nombre="Periodo">{capitalizar(gesto.periodo)}</Dato>
              <Dato nombre="Para">{gesto.perfiles.map(capitalizar).join(', ')}</Dato>
            </dl>
            <div className="mt-4 grid">
              <BotonPlan gesto={gesto} plan={plan} />
            </div>
          </aside>

          <div className="rounded-2xl border border-line bg-white p-5 sm:p-7 lg:col-start-1">
            <h2 className="text-xl font-bold">Guía paso a paso</h2>
            {gesto.pasos.length === 0 ? (
              <p className="mt-2 text-brand-title">Este EcoGesto aún no tiene pasos publicados.</p>
            ) : (
              <ol className="mt-4 grid gap-3">
                {gesto.pasos.map((paso, indice) => (
                  <li key={paso} className="flex gap-3">
                    <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-soft text-sm font-bold text-brand-dark">
                      {indice + 1}
                    </span>
                    <span className="pt-0.5">{sinNumero(paso)}</span>
                  </li>
                ))}
              </ol>
            )}
            <dl className="mt-6 grid gap-4 border-t border-line pt-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="font-bold">Cómo comprobarlo</dt>
                <dd className="mt-1">{gesto.evidencia}</dd>
              </div>
              <div>
                <dt className="font-bold">Fuente</dt>
                <dd className="mt-1">{gesto.fuente}</dd>
              </div>
            </dl>
          </div>
        </article>
      )}
    </section>
  );
}
