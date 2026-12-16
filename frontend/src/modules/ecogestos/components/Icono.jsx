import { TRAZADOS } from '../icons.js';

export default function Icono({ nombre, className = 'size-6' }) {
  return (
    <svg aria-hidden="true" viewBox="0 -960 960 960" fill="currentColor" className={`shrink-0 ${className}`}>
      <path d={TRAZADOS[nombre] ?? TRAZADOS.eco} />
    </svg>
  );
}
