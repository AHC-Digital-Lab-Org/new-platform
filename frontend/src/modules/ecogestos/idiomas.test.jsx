import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { MemoryRouter, Outlet, Route, Routes } from 'react-router';
import { useAuth } from '@/modules/auth/AuthContext.jsx';
import { ApiError } from '@/shared/api/client.js';
import { getCategorias, getGesto, getGestos, getPlan } from './api.js';
import Ecogestos from './index.jsx';
import { gesto, planCon } from './pages/datosPrueba.js';
import { mensajeError, TEXTOS } from './textos.js';

vi.mock('./api.js', () => ({
  PAGE_SIZE: 12,
  getGestos: vi.fn(),
  getGesto: vi.fn(),
  getCategorias: vi.fn(),
  getPlan: vi.fn(),
  addAlPlan: vi.fn(),
  updateEstado: vi.fn(),
  removeDelPlan: vi.fn(),
}));
vi.mock('@/modules/auth/AuthContext.jsx', () => ({ useAuth: vi.fn() }));

// Igual que Layout: el idioma elegido llega a las pantallas por el contexto del Outlet.
function Marco() {
  const [language, setLanguage] = useState('es');
  return (
    <>
      <button type="button" onClick={() => setLanguage('en')}>cambiar</button>
      <Outlet context={{ language }} />
    </>
  );
}

const mostrar = (ruta) =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route element={<Marco />}>
          <Route path="/ecogestos/*" element={<Ecogestos />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
const cambiarIdioma = () => fireEvent.click(screen.getByRole('button', { name: 'cambiar' }));

beforeEach(() => {
  useAuth.mockReturnValue({ status: 'authenticated' });
  getCategorias.mockResolvedValue({ items: [{ nombre: 'Agua', etiqueta: 'Water', total: 5 }] });
  getGestos.mockResolvedValue({ items: [gesto], total: 1, page: 1, pageSize: 12 });
  getGesto.mockResolvedValue(gesto);
  getPlan.mockResolvedValue(planCon('pendiente'));
});

afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});

const forma = (valor) =>
  typeof valor === 'object'
    ? Object.fromEntries(Object.entries(valor).map(([clave, hijo]) => [clave, forma(hijo)]))
    : typeof valor;

describe('EcoGestos en tres idiomas', () => {
  it.each(['ca', 'en'])('%s tiene los mismos textos de interfaz que el español', (idioma) => {
    const { errores, ...resto } = TEXTOS[idioma];
    expect(forma(resto)).toEqual(forma(TEXTOS.es));
    expect(errores).toBeTruthy();
  });

  it('el catálogo pide el nuevo idioma y conserva los valores de filtro', async () => {
    mostrar('/ecogestos?categoria=Agua&coste=bajo');
    expect(await screen.findByRole('heading', { name: 'Catálogo de EcoGestos' })).toBeTruthy();

    cambiarIdioma();

    expect(await screen.findByRole('heading', { name: 'EcoGestos catalogue' })).toBeTruthy();
    expect((await screen.findByRole('option', { name: 'Water (5)' })).value).toBe('Agua');
    expect(screen.getByRole('option', { name: 'Low cost' }).value).toBe('bajo');
    expect(screen.getByLabelText('Cost').value).toBe('bajo');
    expect(getGestos).toHaveBeenLastCalledWith(
      expect.objectContaining({ categoria: 'Agua', coste: 'bajo', lang: 'en' }),
    );
    expect(getCategorias).toHaveBeenLastCalledWith('en');
  });

  it('la ficha se vuelve a pedir en el idioma elegido', async () => {
    mostrar(`/ecogestos/${gesto.codigo}`);
    expect(await screen.findByRole('heading', { name: 'Guía paso a paso' })).toBeTruthy();

    cambiarIdioma();

    expect(await screen.findByRole('heading', { name: 'Step-by-step guide' })).toBeTruthy();
    expect(getGesto).toHaveBeenLastCalledWith(gesto.codigo, 'en');
  });

  it('el plan se recarga y traduce los estados sin cambiar su valor', async () => {
    mostrar('/ecogestos/plan');
    expect(await screen.findByRole('option', { name: 'Pendiente' })).toBeTruthy();

    cambiarIdioma();

    expect((await screen.findByRole('option', { name: 'To do' })).value).toBe('pendiente');
    expect(screen.getByText('0 of 1 completed')).toBeTruthy();
    expect(getPlan).toHaveBeenLastCalledWith('en');
  });

  it('traduce los errores del servidor fuera del español', () => {
    const error = new ApiError('El EcoGesto ya está en tu plan', { status: 409 });

    expect(mensajeError(error, 'es')).toBe(error.message);
    expect(mensajeError(error, 'en')).toBe(TEXTOS.en.errores.conflicto);
    expect(mensajeError(new ApiError('x', { code: 'NETWORK_ERROR' }), 'ca')).toBe(TEXTOS.ca.errores.red);
  });
});
