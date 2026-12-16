import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { useAuth } from '@/modules/auth/AuthContext.jsx';
import { ApiError } from '@/shared/api/client.js';
import { addAlPlan, getGesto, getPlan } from '../api.js';
import GestoPage from './GestoPage.jsx';
import { gesto } from './datosPrueba.js';

vi.mock('../api.js', () => ({ getGesto: vi.fn(), getPlan: vi.fn(), addAlPlan: vi.fn() }));
vi.mock('@/modules/auth/AuthContext.jsx', () => ({ useAuth: vi.fn() }));

const mostrar = () =>
  render(
    <MemoryRouter initialEntries={[`/ecogestos/${gesto.codigo}`]}>
      <Routes>
        <Route path="/ecogestos/:codigo" element={<GestoPage />} />
      </Routes>
    </MemoryRouter>,
  );

beforeEach(() => {
  useAuth.mockReturnValue({ status: 'anonymous' });
  getGesto.mockResolvedValue(gesto);
  getPlan.mockResolvedValue({ items: [] });
});

afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});

describe('GestoPage', () => {
  it('muestra el impacto y los pasos sin duplicar la numeración', async () => {
    mostrar();

    expect(await screen.findByText('Revisa el mapa')).toBeTruthy();
    expect(screen.getByText('15–40 kg CO₂e')).toBeTruthy();
  });

  it('explica que el gesto no existe', async () => {
    getGesto.mockRejectedValue(new ApiError('No encontrado', { status: 404 }));
    mostrar();

    expect(await screen.findByText('No encontramos este EcoGesto')).toBeTruthy();
  });

  it('muestra el fallo al añadir al plan', async () => {
    useAuth.mockReturnValue({ status: 'authenticated' });
    addAlPlan.mockRejectedValue(new ApiError('No se pudo guardar', { status: 500 }));
    mostrar();

    fireEvent.click(await screen.findByRole('button', { name: /Añadir a mi plan/ }));

    expect((await screen.findByRole('alert')).textContent).toContain('No se pudo guardar');
  });
});
