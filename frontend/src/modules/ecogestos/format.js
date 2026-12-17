import { TEXTOS } from './textos.js';

export const PERFILES = ['ciudadano', 'familia', 'empleado', 'comunidad'];
export const DIFICULTADES = ['muy fácil', 'fácil', 'moderada', 'avanzada'];
export const COSTES = ['sin coste', 'bajo', 'variable'];
export const ESTADOS = ['pendiente', 'en_curso', 'completado'];

export const capitalizar = (texto = '') => texto.charAt(0).toUpperCase() + texto.slice(1);

const LOCALES = { es: 'es-ES', ca: 'ca-ES', en: 'en-GB' };
const formatos = Object.fromEntries(
  Object.entries(LOCALES).map(([idioma, locale]) => [
    idioma,
    new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }),
  ]),
);

// Devuelve null cuando no hay ninguna cifra: el llamante decide qué mostrar.
export function formatRango(min, max, idioma = 'es') {
  if (min == null && max == null) return null;
  const numero = formatos[idioma];
  const textos = TEXTOS[idioma];
  if (min == null) return textos.hasta(`${numero.format(max)} kg CO₂e`);
  if (max == null) return textos.desde(`${numero.format(min)} kg CO₂e`);
  if (min === max) return `${numero.format(min)} kg CO₂e`;
  return `${numero.format(min)}–${numero.format(max)} kg CO₂e`;
}

// Los pasos del inventario ya vienen numerados; la lista <ol> pone su propio número.
export const sinNumero = (paso) => paso.replace(/^\s*\d+[.)]\s*/, '');
