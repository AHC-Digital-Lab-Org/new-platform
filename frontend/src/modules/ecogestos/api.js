import { api } from '@/shared/api/client.js';

export const PAGE_SIZE = 12;

export const getCategorias = () => api('/ecogestos/categorias');

export const getGestos = (filtros = {}) => {
  const params = new URLSearchParams();
  Object.entries(filtros).forEach(([clave, valor]) => {
    if (valor) params.set(clave, valor);
  });
  params.set('pageSize', PAGE_SIZE);
  return api(`/ecogestos?${params}`);
};

const ruta = (codigo) => encodeURIComponent(codigo);

export const getGesto = (codigo) => api(`/ecogestos/${ruta(codigo)}`);

export const getPlan = () => api('/ecogestos/plan');

export const addAlPlan = (codigo) =>
  api('/ecogestos/plan', { method: 'POST', body: { codigo } });

export const updateEstado = (codigo, estado) =>
  api(`/ecogestos/plan/${ruta(codigo)}`, { method: 'PATCH', body: { estado } });

export const removeDelPlan = (codigo) =>
  api(`/ecogestos/plan/${ruta(codigo)}`, { method: 'DELETE' });
