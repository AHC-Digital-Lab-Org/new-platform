import SmartLink from '@/pages/landing/SmartLink.jsx';
import { getSite } from '@/pages/site/content/index.js';

// Enlaza las herramientas entre sí (calculadora -> EcoGestos -> cuenta) sin
// tocar el código de cada módulo.
export default function NextStep({ pathname, status, language }) {
  const { next } = getSite(language);
  let step = null;
  if (pathname === '/calculadora/resultados') step = next.calculator;
  else if (pathname === '/ecogestos' && status === 'anonymous') step = next.ecogestos;
  if (!step) return null;

  return (
    <aside className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-soft p-5">
      <div>
        <h2 className="text-xl font-bold text-brand-dark">{step.title}</h2>
        <p>{step.text}</p>
      </div>
      <SmartLink
        href={step.cta.href}
        className="rounded-lg bg-brand-dark px-5 py-3 font-bold text-white hover:bg-ink focus-visible:outline-2 focus-visible:outline-brand-dark"
      >
        {step.cta.label}
      </SmartLink>
    </aside>
  );
}
