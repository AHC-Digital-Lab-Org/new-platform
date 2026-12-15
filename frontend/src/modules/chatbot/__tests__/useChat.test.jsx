import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, renderHook } from '@testing-library/react';
import { ask } from '../api.js';
import { useChat } from '../useChat.js';

vi.mock('../api.js', () => ({ ask: vi.fn() }));

const answerWith = (answer) =>
  ask.mockResolvedValueOnce({ answer, signature: `firma-${answer}` });

const send = (result, text) => act(() => result.current.send(text));

const lastHistory = () => ask.mock.calls.at(-1)[0].history;

afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});

describe('useChat', () => {
  it('envía el historial con las firmas recibidas', async () => {
    const { result } = renderHook(() => useChat('es'));
    answerWith('r1');
    await send(result, 'p1');
    answerWith('r2');
    await send(result, 'p2');

    expect(lastHistory()).toEqual([
      { role: 'user', text: 'p1' },
      { role: 'assistant', text: 'r1', signature: 'firma-r1' },
    ]);
  });

  it('deja fuera del historial las preguntas que fallaron', async () => {
    const { result } = renderHook(() => useChat('es'));
    ask.mockRejectedValueOnce({ code: 'CHATBOT_BUSY' });
    await send(result, 'falla');
    answerWith('r1');
    await send(result, 'p1');
    answerWith('r2');
    await send(result, 'p2');

    expect(lastHistory().map((turn) => turn.text)).toEqual(['p1', 'r1']);
  });

  it('limita el historial a los últimos 10 turnos', async () => {
    const { result } = renderHook(() => useChat('es'));
    for (let i = 1; i <= 7; i += 1) {
      answerWith(`r${i}`);
      await send(result, `p${i}`);
    }

    expect(lastHistory()).toHaveLength(10);
    expect(lastHistory()[0]).toEqual({ role: 'user', text: 'p2' });
  });

  it('ignora el texto vacío y el envío con otra solicitud en curso', async () => {
    ask.mockReturnValue(new Promise(() => {}));
    const { result } = renderHook(() => useChat('es'));

    act(() => {
      void result.current.send('   ');
      void result.current.send('uno');
      void result.current.send('dos');
    });

    expect(ask).toHaveBeenCalledTimes(1);
    expect(result.current.sending).toBe(true);
  });

  it('descarta la respuesta que llega después de reiniciar', async () => {
    let resolve;
    ask.mockReturnValue(new Promise((done) => (resolve = done)));
    const { result } = renderHook(() => useChat('es'));
    let pending;
    act(() => {
      pending = result.current.send('p1');
    });
    act(() => result.current.reset());

    await act(async () => {
      resolve({ answer: 'tarde' });
      await pending;
    });

    expect(result.current.messages).toEqual([]);
    expect(result.current.sending).toBe(false);
  });
});
