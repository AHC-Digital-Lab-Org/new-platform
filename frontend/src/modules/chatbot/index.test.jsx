import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Outlet, Route, Routes } from 'react-router';
import { ask } from './api.js';
import Chatbot from './index.jsx';

vi.mock('./api.js', () => ({ ask: vi.fn() }));

const renderChatbot = (language = 'es') =>
  render(
    <MemoryRouter initialEntries={['/chatbot']}>
      <Routes>
        <Route element={<Outlet context={{ language }} />}>
          <Route path="/chatbot" element={<Chatbot />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe('Chatbot', () => {
  it('muestra la bienvenida y sugerencias en el idioma seleccionado', () => {
    renderChatbot('en');

    expect(
      screen.getByRole('heading', { name: 'Your sustainability assistant' }),
    ).toBeTruthy();
    expect(
      screen.getByRole('button', { name: 'What is AHC?' }),
    ).toBeTruthy();
  });

  it('envía una pregunta y presenta la respuesta del asistente', async () => {
    ask.mockResolvedValue({ answer: 'Mide, reduce y registra.' });
    renderChatbot();

    fireEvent.change(screen.getByRole('textbox', { name: 'Escribe tu pregunta' }), {
      target: { value: '¿Cómo empiezo?' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Enviar pregunta' }));

    expect(await screen.findByText('Mide, reduce y registra.')).toBeTruthy();
    expect(ask).toHaveBeenCalledWith('¿Cómo empiezo?');
  });

  it('muestra los errores como aviso sin perder el mensaje enviado', async () => {
    ask.mockRejectedValue(new Error('Servicio no disponible'));
    renderChatbot();

    fireEvent.change(screen.getByRole('textbox', { name: 'Escribe tu pregunta' }), {
      target: { value: '¿Qué es la AHC?' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Enviar pregunta' }));

    expect(await screen.findByText('Servicio no disponible')).toBeTruthy();
    expect(screen.getByText('¿Qué es la AHC?')).toBeTruthy();
  });
});
