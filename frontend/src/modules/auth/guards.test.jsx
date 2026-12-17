import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { RequireAuth, RequireRole } from './guards.jsx';
import { useAuth } from './AuthContext.jsx';

vi.mock('./AuthContext.jsx', () => ({ useAuth: vi.fn() }));

function LoginProbe() {
  const location = useLocation();
  const { from, sessionExpired, loggedOutAll } = location.state ?? {};
  return (
    <>
      <p>login (desde {from?.pathname})</p>
      {sessionExpired && <p>caducada</p>}
      {loggedOutAll && <p>todas cerradas</p>}
    </>
  );
}

const renderAt = (ui) =>
  render(
    <MemoryRouter initialEntries={['/privado']}>
      <Routes>
        <Route path="/" element={<p>inicio</p>} />
        <Route path="/login" element={<LoginProbe />} />
        <Route path="/privado" element={ui} />
      </Routes>
    </MemoryRouter>,
  );

afterEach(cleanup);

describe('RequireAuth', () => {
  it('mientras comprueba la sesión no muestra el contenido ni redirige', () => {
    useAuth.mockReturnValue({ status: 'loading' });
    renderAt(<RequireAuth>secreto</RequireAuth>);
    expect(screen.getByText('Comprobando tu sesión…')).toBeTruthy();
    expect(screen.queryByText('secreto')).toBeNull();
  });

  it('anónimo: redirige a /login recordando la ruta', () => {
    useAuth.mockReturnValue({ status: 'anonymous' });
    renderAt(<RequireAuth>secreto</RequireAuth>);
    expect(screen.getByText('login (desde /privado)')).toBeTruthy();
  });

  it('error de red: ofrece reintentar y no redirige', () => {
    useAuth.mockReturnValue({ status: 'error', retry: vi.fn() });
    renderAt(<RequireAuth>secreto</RequireAuth>);
    expect(screen.getByText('Reintentar')).toBeTruthy();
  });

  const endingWith = (endReason) => {
    const tree = () => (
      <MemoryRouter initialEntries={['/privado']}>
        <Routes>
          <Route path="/" element={<p>inicio</p>} />
          <Route path="/login" element={<LoginProbe />} />
          <Route path="/privado" element={<RequireAuth>secreto</RequireAuth>} />
        </Routes>
      </MemoryRouter>
    );
    useAuth.mockReturnValue({ status: 'authenticated' });
    const view = render(tree());
    useAuth.mockReturnValue({ status: 'anonymous', endReason });
    view.rerender(tree());
  };

  it('si la sesión caduca con la página abierta, el login lo explica', () => {
    endingWith('expired');
    expect(screen.getByText('caducada')).toBeTruthy();
    expect(screen.getByText('login (desde /privado)')).toBeTruthy();
  });

  it('al cerrar todas las sesiones, el login lo confirma', () => {
    endingWith('loggedOutAll');
    expect(screen.getByText('todas cerradas')).toBeTruthy();
  });

  it('al cerrar sesión voluntariamente lleva a la portada', () => {
    endingWith('logout');
    expect(screen.getByText('inicio')).toBeTruthy();
  });

  it('un cierre anterior no afecta a una visita posterior', () => {
    useAuth.mockReturnValue({ status: 'anonymous', endReason: 'logout' });
    renderAt(<RequireAuth>secreto</RequireAuth>);
    expect(screen.getByText('login (desde /privado)')).toBeTruthy();
  });

  it('error al comprobar la sesión: permite salir hacia el login', () => {
    const logout = vi.fn();
    useAuth.mockReturnValue({ status: 'error', retry: vi.fn(), logout });
    renderAt(<RequireAuth>secreto</RequireAuth>);
    screen.getByText('Ir a iniciar sesión').click();
    expect(logout).toHaveBeenCalledWith('retry-login');
  });

  it('autenticado: muestra el contenido', () => {
    useAuth.mockReturnValue({
      status: 'authenticated',
      user: { tipoUsuario: 'usuario_registrado' },
    });
    renderAt(<RequireAuth>secreto</RequireAuth>);
    expect(screen.getByText('secreto')).toBeTruthy();
  });
});

describe('RequireRole', () => {
  it('bloquea a quien no tiene el rol', () => {
    useAuth.mockReturnValue({ user: { tipoUsuario: 'usuario_registrado' } });
    renderAt(<RequireRole roles={['admin']}>panel</RequireRole>);
    expect(screen.getByText('Acceso denegado')).toBeTruthy();
    expect(screen.queryByText('panel')).toBeNull();
  });

  it('deja pasar al rol correcto', () => {
    useAuth.mockReturnValue({ user: { tipoUsuario: 'admin' } });
    renderAt(<RequireRole roles={['admin']}>panel</RequireRole>);
    expect(screen.getByText('panel')).toBeTruthy();
  });
});
