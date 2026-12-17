import { Link, useLocation } from 'react-router';
import { mensajeError, useTextos } from '../textos.js';
import { botonPrincipal, botonSecundario } from './estilos.js';

// `plan` es el resultado de usePlanGestos().
export default function BotonPlan({ gesto, plan }) {
  const location = useLocation();
  const { idioma, textos } = useTextos();
  const t = textos.boton;
  const { codigo, nombre } = gesto;

  if (plan.status === 'anonymous') {
    return (
      <Link to="/login" state={{ from: location }} className={botonSecundario}>
        {t.iniciaSesion}
        <span className="sr-only"> {t.aTuPlan(nombre)}</span>
      </Link>
    );
  }
  if (plan.status !== 'authenticated') return null;

  if (plan.codigos.has(codigo)) {
    return (
      <Link to="/ecogestos/plan" className={`${botonSecundario} !bg-soft !text-brand-dark`}>
        <span aria-hidden="true">✓</span> {t.enTuPlan}
        <span className="sr-only">: {nombre}</span>
      </Link>
    );
  }

  return (
    <div className="grid">
      <button
        type="button"
        onClick={() => plan.agregar(codigo)}
        disabled={plan.enviando !== null}
        className={botonPrincipal}
      >
        {plan.enviando === codigo ? t.anadiendo : t.anadir}
        <span className="sr-only">: {nombre}</span>
      </button>
      {plan.error?.codigo === codigo && (
        <p role="alert" className="mt-1 text-sm text-red-700">{mensajeError(plan.error, idioma)}</p>
      )}
    </div>
  );
}
