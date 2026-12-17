import { api } from '@/shared/api/client.js';

export const PAGE_SIZE = 12;

// `lang` elige el idioma de los textos; códigos, filtros y cifras son los mismos en todos.
export const getCategorias = (lang = 'es') => api(`/ecogestos/categorias?lang=${lang}`);

export const getGestos = (filtros = {}) => {
  const params = new URLSearchParams();
  Object.entries(filtros).forEach(([clave, valor]) => {
    if (valor) params.set(clave, valor);
  });
  params.set('pageSize', PAGE_SIZE);
  return api(`/ecogestos?${params}`);
};

const ruta = (codigo) => encodeURIComponent(codigo);

export const getGesto = (codigo, lang = 'es') => api(`/ecogestos/${ruta(codigo)}?lang=${lang}`);

export const getPlan = (lang = 'es') => api(`/ecogestos/plan?lang=${lang}`);

export const addAlPlan = (codigo) =>
  api('/ecogestos/plan', { method: 'POST', body: { codigo } });

export const updateEstado = (codigo, estado) =>
  api(`/ecogestos/plan/${ruta(codigo)}`, { method: 'PATCH', body: { estado } });

export const removeDelPlan = (codigo) =>
  api(`/ecogestos/plan/${ruta(codigo)}`, { method: 'DELETE' });
