import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { ApiError } from '@/shared/api/client.js';
import { getPlan, removeDelPlan, updateEstado } from '../api.js';
import PlanPage from './PlanPage.jsx';
import { gesto, planCon } from './datosPrueba.js';

vi.mock('../api.js', () => ({ getPlan: vi.fn(), updateEstado: vi.fn(), removeDelPlan: vi.fn() }));

const mostrar = () =>
  render(
    <MemoryRouter>
      <PlanPage />
    </MemoryRouter>,
  );
const selector = () => screen.findByRole('combobox', { name: `Estado de ${gesto.nombre}` });

afterEach(() => {
  cleanup();
  vi.resetAllMocks();
  vi.unstubAllGlobals();
});

describe('PlanPage', () => {
  it('invita a explorar el catálogo si el plan está vacío', async () => {
    getPlan.mockResolvedValue({ items: [], resumen: {} });
    mostrar();

    expect(await screen.findByText('Tu plan está vacío')).toBeTruthy();
  });

  it('cambia el estado y actualiza el resumen', async () => {
    getPlan.mockResolvedValueOnce(planCon('pendiente')).mockResolvedValue(planCon('completado'));
    updateEstado.mockResolvedValue({});
    mostrar();

    fireEvent.change(await selector(), { target: { value: 'completado' } });

    expect(await screen.findByText('1 de 1 completados')).toBeTruthy();
    expect(updateEstado).toHaveBeenCalledWith(gesto.codigo, 'completado');
  });

  it('avisa si no se puede guardar y conserva el estado anterior', async () => {
    getPlan.mockResolvedValue(planCon('pendiente'));
    updateEstado.mockRejectedValue(new ApiError('Fallo del servidor', { status: 500 }));
    mostrar();

    fireEvent.change(await selector(), { target: { value: 'en_curso' } });

    expect((await screen.findByRole('alert')).textContent).toContain('No se pudo guardar');
    expect((await selector()).value).toBe('pendiente');
  });

  it('quita un gesto solo tras confirmar', async () => {
    const confirmar = vi.fn().mockReturnValueOnce(false).mockReturnValueOnce(true);
    vi.stubGlobal('confirm', confirmar);
    getPlan.mockResolvedValueOnce(planCon('pendiente')).mockResolvedValue({ items: [], resumen: {} });
    removeDelPlan.mockResolvedValue(null);
    mostrar();
    const quitar = await screen.findByRole('button', { name: `Quitar ${gesto.nombre}` });

    fireEvent.click(quitar);
    expect(removeDelPlan).not.toHaveBeenCalled();
    fireEvent.click(quitar);

    expect(await screen.findByText('Tu plan está vacío')).toBeTruthy();
    expect(removeDelPlan).toHaveBeenCalledWith(gesto.codigo);
  });

  it('permite reintentar si falla la carga', async () => {
    getPlan.mockRejectedValueOnce(new ApiError('Sin conexión')).mockResolvedValue(planCon('pendiente'));
    mostrar();

    fireEvent.click(await screen.findByRole('button', { name: 'Intentar de nuevo' }));

    expect(await selector()).toBeTruthy();
  });
});
