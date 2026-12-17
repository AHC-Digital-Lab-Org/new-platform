import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import ForbiddenPage from './ForbiddenPage.jsx';
import ErrorStatusPage from './ErrorStatusPage.jsx';

afterEach(cleanup);

describe('ForbiddenPage', () => {
  it('explica el problema y ofrece volver al inicio', () => {
    render(
      <MemoryRouter>
        <ForbiddenPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: 'Acceso denegado' }),
    ).toBeTruthy();
    expect(
      screen.getByRole('link', { name: 'Volver al inicio' }).getAttribute('href'),
    ).toBe('/');
  });

  it('muestra la página 401 con acciones de acceso', () => {
    render(
      <MemoryRouter>
        <ErrorStatusPage status={401} />
      </MemoryRouter>,
    );

    expect(screen.getByText('401')).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Acceso no autorizado' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Ir a iniciar sesión' }).getAttribute('href')).toBe('/login');
  });

  it('muestra el estado 404 para rutas desconocidas', () => {
    render(
      <MemoryRouter>
        <ErrorStatusPage status={404} />
      </MemoryRouter>,
    );

    expect(screen.getByText('404')).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeTruthy();
  });

  it('muestra una pantalla de servicio temporalmente no disponible y permite reintentar', () => {
    const onRetry = vi.fn();
    render(
      <MemoryRouter>
        <ErrorStatusPage status={502} onRetry={onRetry} service="Ecogestos" />
      </MemoryRouter>,
    );

    expect(screen.getByText('502')).toBeTruthy();
    expect(
      screen.getByRole('heading', { name: 'Ecogestos no está disponible ahora' }),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Intentar de nuevo' }));
    expect(onRetry).toHaveBeenCalledOnce();
    expect(screen.getByRole('link', { name: 'Ir a la página de inicio' }).getAttribute('href')).toBe('/');
  });

  it('usa un título genérico cuando no se indica el servicio', () => {
    render(
      <MemoryRouter>
        <ErrorStatusPage status={502} onRetry={() => {}} />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: 'El servicio no está disponible ahora' }),
    ).toBeTruthy();
  });
});
