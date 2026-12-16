import { readFileSync } from 'node:fs';

const source = JSON.parse(readFileSync(new URL('./data/ecogestos.json', import.meta.url), 'utf8'));

// Solo un rango anual en kg de CO2: "200-900 kg CO2/año", "80-200 kg CO2eq/año".
const ANNUAL_CO2_RANGE = /(\d+(?:[.,]\d+)*)-(\d+(?:[.,]\d+)*) kg CO2(?:e|eq)?\/año/;
// Textos cuyo rango no es el impacto anual de la acción (depende del caso o de cuántas veces se haga).
const NOT_ANNUAL_VALUE = /^(var[ií]a|variable|impacto indirecto)|por cada/i;

const toNumber = (text) => Number(text.replaceAll('.', '').replace(',', '.'));

export const parseImpact = (text) => {
  const match = NOT_ANNUAL_VALUE.test(text) ? null : ANNUAL_CO2_RANGE.exec(text);
  return match
    ? { impactoMinKg: toNumber(match[1]), impactoMaxKg: toNumber(match[2]) }
    : { impactoMinKg: null, impactoMaxKg: null };
};

export const stripNumbering = (step) => step.replace(/^\s*\d+[.)]\s+/, '');

const toRecord = (raw) => ({
  codigo: raw.codigo,
  nombre: raw.nombre,
  resumen: raw.resumen,
  categoria: raw.categoria,
  subcategoria: raw.subcategoria,
  perfiles: `|${raw.perfiles.join('|')}|`,
  dificultad: raw.dificultad,
  coste: raw.coste,
  impactoTexto: raw.impacto_estimado,
  ...parseImpact(raw.impacto_estimado),
  periodo: raw.periodo,
  pasos: raw.guia_pasos.map(stripNumbering),
  evidencia: raw.evidencia,
  fuente: raw.fuente,
  icono: raw.icono,
});

export const gestoRecords = source.map(toRecord);
