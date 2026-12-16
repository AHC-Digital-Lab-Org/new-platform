import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { ApiError } from '@/shared/api/client.js';
import { getProducts } from '../api.js';
import ProductsPage from './ProductsPage.jsx';

vi.mock('../api.js', () => ({
  getProducts: vi.fn(),
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe('ProductsPage', () => {
  it('reemplaza el mensaje técnico 502 por una pantalla explicativa y permite reintentar', async () => {
    getProducts
      .mockRejectedValueOnce(
        new ApiError('Error 502', { status: 502, code: 'UNKNOWN_ERROR' }),
      )
      .mockResolvedValueOnce({ items: [{ id: '1', name: 'Botella reutilizable', priceCents: 500 }] });

    render(
      <MemoryRouter>
        <ProductsPage />
      </MemoryRouter>,
    );

    fireEvent.click(
      await screen.findByRole('button', { name: 'Intentar de nuevo' }),
    );

    expect(await screen.findByText('Botella reutilizable')).toBeTruthy();
    expect(getProducts).toHaveBeenCalledTimes(2);
  });
});
