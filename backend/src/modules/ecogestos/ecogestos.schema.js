import { z } from 'zod';
import { IDIOMA_POR_DEFECTO, IDIOMAS } from './ecogestos.i18n.js';

export const ESTADOS = ['pendiente', 'en_curso', 'completado'];

// Un filtro vacío (`?categoria=`) equivale a no filtrar.
const filtro = (schema) => z.preprocess((value) => (value === '' ? undefined : value), schema.optional());
const texto = (max) => z.string().trim().max(max);
const codigo = z.string().trim().min(1).max(20);
// `?lang=` vacío equivale al español.
const lang = z.preprocess(
  (value) => (value === '' ? undefined : value),
  z.enum(IDIOMAS).default(IDIOMA_POR_DEFECTO),
);

export const langQuery = z.object({ lang });

export const listGestosQuery = z.object({
  lang,
  q: filtro(texto(100)),
  categoria: filtro(texto(80)),
  perfil: filtro(texto(30).regex(/^[\p{L}_-]*$/u, 'Perfil no válido')),
  dificultad: filtro(texto(20)),
  coste: filtro(texto(20)),
  page: z.coerce.number().int().min(1).max(10000).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export const codigoParams = z.object({ codigo });

export const addPlanItemBody = z.object({ codigo }).strict();

export const updatePlanItemBody = z.object({ estado: z.enum(ESTADOS) }).strict();
