import { Link, useLocation } from 'react-router';
import { capitalizar, formatRango } from '../format.js';
import { useTextos } from '../textos.js';
import BotonPlan from './BotonPlan.jsx';
import Icono from './Icono.jsx';

export default function TarjetaGesto({ gesto, plan }) {
  const { search } = useLocation();
  const { idioma, textos } = useTextos();
  const t = textos.tarjeta;
  const { etiquetas } = gesto;
  const rango = formatRango(gesto.impactoMinKg, gesto.impactoMaxKg, idioma);

  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-soft text-brand-dark">
          <Icono nombre={gesto.icono} />
        </span>
        <p className="text-xs font-bold uppercase tracking-wide text-brand-title">{etiquetas.categoria}</p>
      </div>
      <h2 className="mt-3 text-lg font-bold leading-snug">
        <Link
          to={`/ecogestos/${gesto.codigo}`}
          state={{ busqueda: search }}
          className="hover:text-brand-dark hover:underline"
        >
          {gesto.nombre}
        </Link>
      </h2>
      <p className="mt-2 text-sm">{gesto.resumen}</p>
      <ul aria-label={t.caracteristicas} className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
        <li className="rounded-full bg-soft px-3 py-1">{t.dificultad}: {etiquetas.dificultad}</li>
        <li className="rounded-full bg-soft px-3 py-1">{capitalizar(etiquetas.coste)}</li>
      </ul>
      <p className="mt-auto pt-4 text-sm font-bold text-brand-dark">
        {rango ? t.alAnio(rango) : gesto.impactoTexto}
      </p>
      <div className="mt-3 grid">
        <BotonPlan gesto={gesto} plan={plan} />
      </div>
    </article>
  );
}
