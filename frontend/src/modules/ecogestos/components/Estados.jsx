import { mensajeError, useTextos } from '../textos.js';
import { botonPrincipal } from './estilos.js';

export function Cargando({ children }) {
  return (
    <p role="status" className="mt-6 rounded-2xl border border-line bg-white p-6 text-brand-title">
      {children}
    </p>
  );
}

export function ErrorCarga({ error, onRetry }) {
  const { idioma, textos } = useTextos();
  return (
    <div role="alert" className="mt-6 rounded-2xl border border-red-300 bg-red-50 p-6 text-red-800">
      <p>{mensajeError(error, idioma)}</p>
      <button type="button" onClick={onRetry} className={`${botonPrincipal} mt-3`}>
        {textos.intentarDeNuevo}
      </button>
    </div>
  );
}

export function Vacio({ titulo, children }) {
  return (
    <div role="status" className="mt-6 rounded-2xl border border-dashed border-line bg-white p-8 text-center">
      <p className="text-lg font-bold">{titulo}</p>
      {children}
    </div>
  );
}
