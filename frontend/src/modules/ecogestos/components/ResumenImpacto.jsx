import { formatRango } from '../format.js';

function porCategoria(items) {
  const grupos = new Map();
  items.forEach(({ gesto }) => {
    const grupo = grupos.get(gesto.categoria) ?? { total: 0, min: null, max: null };
    const min = gesto.impactoMinKg ?? gesto.impactoMaxKg;
    const max = gesto.impactoMaxKg ?? gesto.impactoMinKg;
    grupo.total += 1;
    if (min != null) {
      grupo.min += min;
      grupo.max += max;
    }
    grupos.set(gesto.categoria, grupo);
  });
  return [...grupos].sort(([, a], [, b]) => b.max - a.max);
}

export default function ResumenImpacto({ items, resumen }) {
  const sinCifra = items.filter(
    ({ gesto }) => gesto.impactoMinKg == null && gesto.impactoMaxKg == null,
  ).length;

  return (
    <aside aria-labelledby="resumen-titulo" className="rounded-2xl border border-line bg-white p-5">
      <h2 id="resumen-titulo" className="text-xl font-bold">Resumen de impacto</h2>

      <p id="resumen-avance" className="mt-3 text-sm font-semibold">
        {resumen.completados} de {resumen.total} completados
      </p>
      <progress
        aria-labelledby="resumen-avance"
        value={resumen.completados}
        max={resumen.total}
        className="mt-1 h-3 w-full appearance-none overflow-hidden rounded-full bg-soft [&::-moz-progress-bar]:bg-brand-dark [&::-webkit-progress-bar]:bg-soft [&::-webkit-progress-value]:bg-brand-dark"
      />

      <dl className="mt-4 grid gap-3">
        <div className="rounded-xl bg-soft p-3">
          <dt className="text-sm">Potencial de tu plan al año</dt>
          <dd className="text-xl font-black text-brand-dark">
            {formatRango(resumen.impactoMinKg, resumen.impactoMaxKg)}
          </dd>
        </div>
        <div className="rounded-xl bg-soft p-3">
          <dt className="text-sm">Ya logrado con lo completado</dt>
          <dd className="text-xl font-black text-brand-dark">
            {formatRango(resumen.logradoMinKg, resumen.logradoMaxKg)}
          </dd>
        </div>
      </dl>

      <h3 className="mt-5 text-sm font-bold">Por categoría</h3>
      <ul className="mt-1 text-sm">
        {porCategoria(items).map(([categoria, grupo]) => (
          <li key={categoria} className="border-t border-line py-2">
            <span className="font-semibold">{categoria}</span> ({grupo.total})
            <span className="block text-brand-title">
              {formatRango(grupo.min, grupo.max) ?? 'Sin cifra estimada'}
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-3 text-xs text-brand-title">
        Cifras orientativas: el ahorro real depende de tus hábitos.
        {sinCifra > 0 && ` Gestos sin cifra estimada (no suman): ${sinCifra}.`}
      </p>
    </aside>
  );
}
