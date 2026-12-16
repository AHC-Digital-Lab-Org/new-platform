import { describe, expect, it } from 'vitest';
import { gestoRecords } from '../ecogestos.data.js';
import { IDIOMAS, traducciones, traducirGesto } from '../ecogestos.i18n.js';

const codigos = gestoRecords.map((gesto) => gesto.codigo).sort();
const perfiles = (registro) => registro.perfiles.split('|').filter(Boolean);
const gestos = gestoRecords.map((registro) => ({ ...registro, perfiles: perfiles(registro) }));
const valores = (campo) => [...new Set(gestos.flatMap((gesto) => gesto[campo]))].sort();

const DICCIONARIOS = {
  categorias: 'categoria',
  subcategorias: 'subcategoria',
  dificultades: 'dificultad',
  costes: 'coste',
  perfiles: 'perfiles',
  periodos: 'periodo',
  fuentes: 'fuente',
};

// Las cifras se comparan por su valor: el inglés intercambia el punto y la coma.
const cifras = (texto, idioma) =>
  (texto.replace(/CO2/g, 'CO').match(/\d+(?:[.,]\d+)*/g) ?? [])
    .map((cifra) =>
      Number(idioma === 'en' ? cifra.replaceAll(',', '') : cifra.replaceAll('.', '').replace(',', '.')),
    )
    .sort((a, b) => a - b);

describe.each(IDIOMAS)('catálogo en %s', (idioma) => {
  it('cubre los 50 gestos con todos sus textos', () => {
    const traducidos = gestos.map((gesto) => traducirGesto(gesto, idioma));

    expect(traducidos).toHaveLength(50);
    for (const gesto of traducidos) {
      const textos = [
        gesto.nombre, gesto.resumen, gesto.impactoTexto, gesto.evidencia, gesto.fuente, ...gesto.pasos,
        gesto.etiquetas.categoria, gesto.etiquetas.subcategoria, gesto.etiquetas.dificultad,
        gesto.etiquetas.coste, gesto.etiquetas.periodo, ...gesto.etiquetas.perfiles,
      ];
      expect(textos.every((texto) => typeof texto === 'string' && texto.trim())).toBe(true);
    }
  });
});

describe.each(Object.keys(traducciones))('traducción %s', (idioma) => {
  const traduccion = traducciones[idioma];

  it('tiene exactamente los 50 códigos del catálogo', () => {
    expect(Object.keys(traduccion.gestos).sort()).toEqual(codigos);
  });

  it.each(Object.entries(DICCIONARIOS))('cubre todos los valores de %s', (diccionario, campo) => {
    expect(Object.keys(traduccion[diccionario]).sort()).toEqual(valores(campo));
  });

  it.each(gestoRecords)('$codigo: traducido, con los mismos pasos y cifras', (registro) => {
    const texto = traduccion.gestos[registro.codigo];

    expect(Object.keys(texto).sort()).toEqual(['evidencia', 'impactoTexto', 'nombre', 'pasos', 'resumen']);
    expect(texto.pasos).toHaveLength(registro.pasos.length);
    // Ningún texto largo se ha quedado en español.
    expect(texto.resumen).not.toBe(registro.resumen);
    expect(texto.evidencia).not.toBe(registro.evidencia);
    texto.pasos.forEach((paso, i) => {
      expect(paso).not.toBe(registro.pasos[i]);
      expect(cifras(paso, idioma)).toEqual(cifras(registro.pasos[i], 'es'));
    });
    for (const campo of ['nombre', 'resumen', 'impactoTexto', 'evidencia']) {
      expect(cifras(texto[campo], idioma)).toEqual(cifras(registro[campo], 'es'));
    }
  });
});
