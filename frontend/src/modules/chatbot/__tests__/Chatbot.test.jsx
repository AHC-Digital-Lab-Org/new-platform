import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Outlet, Route, Routes } from 'react-router';
import { ApiError } from '@/shared/api/client.js';
import { ask } from '../api.js';
import Chatbot from '../index.jsx';

vi.mock('../api.js', () => ({ ask: vi.fn() }));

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

const type = (value) =>
  fireEvent.change(screen.getByRole('textbox'), { target: { value } });

const submit = (value) => {
  type(value);
  fireEvent.submit(screen.getByRole('textbox').closest('form'));
};

afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});

describe('Chatbot', () => {
  it('muestra la bienvenida y sugerencias en el idioma seleccionado', () => {
    renderChatbot('en');

    expect(
      screen.getByRole('heading', { name: 'Your sustainability assistant' }),
    ).toBeTruthy();
    expect(screen.getByRole('button', { name: 'What is AHC?' })).toBeTruthy();
    expect(screen.getByText(/Do not share personal data/)).toBeTruthy();
  });

  it('envía la pregunta con idioma y presenta la respuesta', async () => {
    ask.mockResolvedValue({ answer: 'Mide, reduce y registra.' });
    renderChatbot('ca');

    submit('  Com començo?  ');

    expect(await screen.findByText('Mide, reduce y registra.')).toBeTruthy();
    expect(ask).toHaveBeenCalledWith({
      question: 'Com començo?',
      history: [],
      locale: 'ca',
    });
  });

  it.each([
    ['es', 'CHATBOT_BUSY', /muchas consultas/],
    ['ca', 'CHATBOT_UNAVAILABLE', /no està disponible/],
    ['en', 'CHATBOT_BAD_RESPONSE', /No valid answer/],
    ['en', 'TOO_MANY_REQUESTS', /too many questions.*about 2 min/],
    ['ca', 'UNKNOWN_ERROR', /No s’ha pogut enviar/],
  ])('en %s traduce %s sin mostrar el mensaje del servidor', async (language, code, text) => {
    ask.mockRejectedValue(
      new ApiError('detalle del servidor', { code, retryAfter: 90 }),
    );
    renderChatbot(language);

    submit('Hola');

    expect((await screen.findByRole('alert')).textContent).toMatch(text);
    expect(screen.queryByText('detalle del servidor')).toBeNull();
    expect(screen.getByText('Hola')).toBeTruthy();
  });

  it('reinicia la conversación', async () => {
    ask.mockResolvedValue({ answer: 'Respuesta' });
    renderChatbot();
    submit('Hola');
    await screen.findByText('Respuesta');

    fireEvent.click(screen.getByRole('button', { name: 'Nueva conversación' }));

    expect(screen.queryByText('Respuesta')).toBeNull();
    expect(screen.getByRole('button', { name: '¿Qué es la AHC?' })).toBeTruthy();
  });
});
