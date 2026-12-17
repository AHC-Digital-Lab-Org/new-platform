import { formatRango } from '../format.js';
import { useTextos } from '../textos.js';

function porCategoria(items) {
  const grupos = new Map();
  items.forEach(({ gesto }) => {
    const grupo = grupos.get(gesto.categoria)
      ?? { etiqueta: gesto.etiquetas.categoria, total: 0, min: null, max: null };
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
  const { idioma, textos } = useTextos();
  const t = textos.resumen;
  const rango = (min, max) => formatRango(min, max, idioma);
  const sinCifra = items.filter(
    ({ gesto }) => gesto.impactoMinKg == null && gesto.impactoMaxKg == null,
  ).length;

  return (
    <aside aria-labelledby="resumen-titulo" className="rounded-2xl border border-line bg-white p-5">
      <h2 id="resumen-titulo" className="text-xl font-bold">{t.titulo}</h2>

      <p id="resumen-avance" className="mt-3 text-sm font-semibold">
        {t.avance(resumen.completados, resumen.total)}
      </p>
      <progress
        aria-labelledby="resumen-avance"
        value={resumen.completados}
        max={resumen.total}
        className="mt-1 h-3 w-full appearance-none overflow-hidden rounded-full bg-soft [&::-moz-progress-bar]:bg-brand-dark [&::-webkit-progress-bar]:bg-soft [&::-webkit-progress-value]:bg-brand-dark"
      />

      <dl className="mt-4 grid gap-3">
        <div className="rounded-xl bg-soft p-3">
          <dt className="text-sm">{t.potencial}</dt>
          <dd className="text-xl font-black text-brand-dark">
            {rango(resumen.impactoMinKg, resumen.impactoMaxKg)}
          </dd>
        </div>
        <div className="rounded-xl bg-soft p-3">
          <dt className="text-sm">{t.logrado}</dt>
          <dd className="text-xl font-black text-brand-dark">
            {rango(resumen.logradoMinKg, resumen.logradoMaxKg)}
          </dd>
        </div>
      </dl>

      <h3 className="mt-5 text-sm font-bold">{t.porCategoria}</h3>
      <ul className="mt-1 text-sm">
        {porCategoria(items).map(([categoria, grupo]) => (
          <li key={categoria} className="border-t border-line py-2">
            <span className="font-semibold">{grupo.etiqueta}</span> ({grupo.total})
            <span className="block text-brand-title">
              {rango(grupo.min, grupo.max) ?? textos.gesto.sinCifra}
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-3 text-xs text-brand-title">
        {t.aviso}
        {sinCifra > 0 && ` ${t.sinCifra(sinCifra)}`}
      </p>
    </aside>
  );
}
