// Traducciones del catálogo. La base de datos guarda el texto en español, que es la fuente;
// ca y en se superponen al servir, así que códigos, valores de filtro y cifras no cambian.
import { readFileSync } from 'node:fs';
import { gestoRecords } from './ecogestos.data.js';

export const IDIOMAS = ['es', 'ca', 'en'];
export const IDIOMA_POR_DEFECTO = 'es';

const leer = (idioma) =>
  JSON.parse(readFileSync(new URL(`./data/i18n/${idioma}.json`, import.meta.url), 'utf8'));

export const traducciones = { ca: leer('ca'), en: leer('en') };

// En español la etiqueta es el propio valor guardado.
const etiqueta = (diccionario, valor, idioma) => traducciones[idioma]?.[diccionario]?.[valor] ?? valor;

export const etiquetaCategoria = (categoria, idioma) => etiqueta('categorias', categoria, idioma);

export const traducirGesto = (gesto, idioma = IDIOMA_POR_DEFECTO) => {
  // Un gesto sin traducción (aún no añadida) se sirve en español.
  const texto = traducciones[idioma]?.gestos[gesto.codigo];
  return {
    ...gesto,
    ...texto,
    fuente: etiqueta('fuentes', gesto.fuente, idioma),
    // Textos para mostrar; los campos originales siguen sirviendo para filtrar.
    etiquetas: {
      categoria: etiquetaCategoria(gesto.categoria, idioma),
      subcategoria: etiqueta('subcategorias', gesto.subcategoria, idioma),
      dificultad: etiqueta('dificultades', gesto.dificultad, idioma),
      coste: etiqueta('costes', gesto.coste, idioma),
      periodo: etiqueta('periodos', gesto.periodo, idioma),
      perfiles: gesto.perfiles.map((perfil) => etiqueta('perfiles', perfil, idioma)),
    },
  };
};

// Sin mayúsculas, acentos, punto volado ni tipos de apóstrofo: «illuminacio» encuentra «Il·luminació».
const normalizar = (texto) =>
  texto
    .normalize('NFD')
    .replace(/[̀-ͯ·]/g, '')
    .replace(/[’‘]/g, "'")
    .toLowerCase();

// Búsqueda en ca/en sobre los mismos campos que la de español en la base de datos.
export const codigosQueCoinciden = (q, idioma) => {
  const buscado = normalizar(q);
  return gestoRecords
    .filter((registro) => {
      const texto = traducciones[idioma].gestos[registro.codigo] ?? registro;
      return [
        registro.codigo,
        texto.nombre,
        texto.resumen,
        etiqueta('subcategorias', registro.subcategoria, idioma),
      ].some((campo) => normalizar(campo).includes(buscado));
    })
    .map((registro) => registro.codigo);
};
