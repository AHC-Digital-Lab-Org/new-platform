import { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import ErrorStatusPage from '@/pages/ErrorStatusPage.jsx';
import { useFetch } from '@/shared/hooks/useFetch.js';
import { getGesto } from '../api.js';
import BotonPlan from '../components/BotonPlan.jsx';
import { Cargando, ErrorCarga, Vacio } from '../components/Estados.jsx';
import Icono from '../components/Icono.jsx';
import { capitalizar, formatRango, sinNumero } from '../format.js';
import { useTextos } from '../textos.js';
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
  const { idioma, textos } = useTextos();
  const t = textos.gesto;
  const { data: gesto, error, loading } = useFetch(
    () => getGesto(codigo, idioma),
    [codigo, idioma, retry],
  );
  const plan = usePlanGestos();
  const reintentar = () => setRetry((actual) => actual + 1);
  // Conserva los filtros del catálogo al volver.
  const catalogo = `/ecogestos${location.state?.busqueda ?? ''}`;

  if (!loading && error?.status === 502) {
    return <ErrorStatusPage status={502} service="Ecogestos" onRetry={reintentar} />;
  }

  const rango = gesto && formatRango(gesto.impactoMinKg, gesto.impactoMaxKg, idioma);

  return (
    <section>
      <Link to={catalogo} className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-dark underline">
        ← {t.volver}
      </Link>

      {loading && <Cargando>{t.cargando}</Cargando>}
      {!loading && error?.status === 404 && (
        <Vacio titulo={t.noEncontrado}>
          <p className="mt-1 text-brand-title">{t.retirado}</p>
        </Vacio>
      )}
      {!loading && error && error.status !== 404 && <ErrorCarga error={error} onRetry={reintentar} />}

      {!loading && gesto && (
        <article className="mt-3 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
          <header className="rounded-2xl border border-line bg-white p-5 sm:p-7 lg:col-start-1">
            <p className="flex items-center gap-2 text-sm font-bold text-brand-title">
              <Icono nombre={gesto.icono} className="size-7 text-brand-dark" />
              {gesto.etiquetas.categoria} · {gesto.etiquetas.subcategoria}
            </p>
            <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">{gesto.nombre}</h1>
            <p className="mt-3 text-lg">{gesto.resumen}</p>
          </header>

          <aside aria-label={t.impactoYDatos} className="rounded-2xl border border-line bg-white p-5 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <h2 className="text-sm font-bold text-brand-title">{t.impactoAnual}</h2>
            <p className="mt-1 text-2xl font-black text-brand-dark">{rango ?? t.sinCifra}</p>
            <p className="mt-1 text-sm">{gesto.impactoTexto}</p>
            <dl className="mt-4 text-sm">
              <Dato nombre={t.dificultad}>{capitalizar(gesto.etiquetas.dificultad)}</Dato>
              <Dato nombre={t.coste}>{capitalizar(gesto.etiquetas.coste)}</Dato>
              <Dato nombre={t.periodo}>{capitalizar(gesto.etiquetas.periodo)}</Dato>
              <Dato nombre={t.para}>{gesto.etiquetas.perfiles.map(capitalizar).join(', ')}</Dato>
            </dl>
            <div className="mt-4 grid">
              <BotonPlan gesto={gesto} plan={plan} />
            </div>
          </aside>

          <div className="rounded-2xl border border-line bg-white p-5 sm:p-7 lg:col-start-1">
            <h2 className="text-xl font-bold">{t.guia}</h2>
            {gesto.pasos.length === 0 ? (
              <p className="mt-2 text-brand-title">{t.sinPasos}</p>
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
                <dt className="font-bold">{t.evidencia}</dt>
                <dd className="mt-1">{gesto.evidencia}</dd>
              </div>
              <div>
                <dt className="font-bold">{t.fuente}</dt>
                <dd className="mt-1">{gesto.fuente}</dd>
              </div>
            </dl>
          </div>
        </article>
      )}
    </section>
  );
}
