import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { useAuth } from '@/modules/auth/AuthContext.jsx';
import { ApiError } from '@/shared/api/client.js';
import { addAlPlan, getCategorias, getGestos, getPlan } from '../api.js';
import CatalogoPage from './CatalogoPage.jsx';
import { gesto, planCon } from './datosPrueba.js';

vi.mock('../api.js', () => ({
  PAGE_SIZE: 12,
  getGestos: vi.fn(),
  getCategorias: vi.fn(),
  getPlan: vi.fn(),
  addAlPlan: vi.fn(),
}));
vi.mock('@/modules/auth/AuthContext.jsx', () => ({ useAuth: vi.fn() }));

const pagina = (items) => ({ items, total: items.length, page: 1, pageSize: 12 });
const mostrar = (ruta = '/ecogestos') =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <CatalogoPage />
    </MemoryRouter>,
  );

beforeEach(() => {
  useAuth.mockReturnValue({ status: 'anonymous' });
  getCategorias.mockResolvedValue({ items: [{ nombre: 'Agua', etiqueta: 'Agua', total: 5 }] });
  getGestos.mockResolvedValue(pagina([gesto]));
  getPlan.mockResolvedValue({ items: [] });
});

afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});

describe('CatalogoPage', () => {
  it('muestra el catálogo sin sesión y pide iniciarla para el plan', async () => {
    mostrar();

    expect(await screen.findByRole('link', { name: gesto.nombre })).toBeTruthy();
    expect(screen.getByRole('link', { name: /Inicia sesión para añadir/ }).getAttribute('href')).toBe('/login');
    expect(getPlan).not.toHaveBeenCalled();
  });

  it('aplica la búsqueda y los filtros a la petición', async () => {
    mostrar();
    await screen.findByRole('option', { name: 'Agua (5)' });

    fireEvent.change(screen.getByLabelText('Categoría'), { target: { value: 'Agua' } });
    fireEvent.change(screen.getByLabelText('Buscar'), { target: { value: 'ducha' } });

    await vi.waitFor(() =>
      expect(getGestos).toHaveBeenLastCalledWith(
        expect.objectContaining({ q: 'ducha', categoria: 'Agua', page: 1 }),
      ),
    );
  });

  it('no pierde un filtro elegido justo después de escribir', async () => {
    mostrar();
    await screen.findByRole('option', { name: 'Agua (5)' });

    fireEvent.change(screen.getByLabelText('Buscar'), { target: { value: 'ducha' } });
    fireEvent.change(screen.getByLabelText('Categoría'), { target: { value: 'Agua' } });

    await vi.waitFor(() =>
      expect(getGestos).toHaveBeenLastCalledWith(
        expect.objectContaining({ q: 'ducha', categoria: 'Agua' }),
      ),
    );
  });

  it('avisa cuando no hay resultados y permite ver todo', async () => {
    getGestos.mockResolvedValue(pagina([]));
    mostrar('/ecogestos?q=nada');

    expect(await screen.findByText('Sin resultados')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Ver todo el catálogo' }));

    await vi.waitFor(() =>
      expect(getGestos).toHaveBeenLastCalledWith(expect.objectContaining({ q: '' })),
    );
  });

  it('muestra el error y permite reintentar', async () => {
    getGestos.mockRejectedValueOnce(new ApiError('Fallo del servidor', { status: 500 }));
    mostrar();

    fireEvent.click(await screen.findByRole('button', { name: 'Intentar de nuevo' }));

    expect(await screen.findByRole('link', { name: gesto.nombre })).toBeTruthy();
  });

  it('reemplaza el 502 por la pantalla de servicio no disponible', async () => {
    getGestos.mockRejectedValueOnce(new ApiError('Error 502', { status: 502 }));
    mostrar();

    expect(await screen.findByRole('heading', { name: 'Ecogestos no está disponible ahora' })).toBeTruthy();
  });

  it('añade un gesto al plan y lo marca', async () => {
    useAuth.mockReturnValue({ status: 'authenticated' });
    addAlPlan.mockResolvedValue({});
    mostrar();

    fireEvent.click(await screen.findByRole('button', { name: /Añadir a mi plan/ }));

    expect(await screen.findByRole('link', { name: /En tu plan/ })).toBeTruthy();
    expect(addAlPlan).toHaveBeenCalledWith(gesto.codigo);
  });

  it('marca los gestos que ya estaban en el plan', async () => {
    useAuth.mockReturnValue({ status: 'authenticated' });
    getPlan.mockResolvedValue(planCon('pendiente'));
    mostrar();

    expect(await screen.findByRole('link', { name: /En tu plan/ })).toBeTruthy();
  });
});
