export const PERFILES = ['ciudadano', 'familia', 'empleado', 'comunidad'];
export const DIFICULTADES = ['muy fácil', 'fácil', 'moderada', 'avanzada'];
export const COSTES = ['sin coste', 'bajo', 'variable'];
export const ESTADOS = [
  { valor: 'pendiente', etiqueta: 'Pendiente' },
  { valor: 'en_curso', etiqueta: 'En curso' },
  { valor: 'completado', etiqueta: 'Completado' },
];

export const capitalizar = (texto = '') => texto.charAt(0).toUpperCase() + texto.slice(1);

const numero = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 1 });

// Devuelve null cuando no hay ninguna cifra: el llamante decide qué mostrar.
export function formatRango(min, max) {
  if (min == null && max == null) return null;
  if (min == null) return `hasta ${numero.format(max)} kg CO₂e`;
  if (max == null) return `desde ${numero.format(min)} kg CO₂e`;
  if (min === max) return `${numero.format(min)} kg CO₂e`;
  return `${numero.format(min)}–${numero.format(max)} kg CO₂e`;
}

// Los pasos del inventario ya vienen numerados; la lista <ol> pone su propio número.
export const sinNumero = (paso) => paso.replace(/^\s*\d+[.)]\s*/, '');
