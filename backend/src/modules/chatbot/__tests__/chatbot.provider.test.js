import { describe, expect, it, vi } from 'vitest';

const generateContent = vi.hoisted(() => vi.fn());

vi.mock('@google/genai', () => ({
  GoogleGenAI: class {
    models = { generateContent };
  },
}));

import { generate, TIMEOUT_MS } from '../chatbot.provider.js';

describe('proveedor Gemini', () => {
  it('limita la duración de la llamada', async () => {
    generateContent.mockResolvedValue({ text: ' Hola ' });

    await expect(
      generate({ systemInstruction: 'x', contents: [] }),
    ).resolves.toBe('Hola');
    expect(generateContent.mock.calls[0][0].config.httpOptions).toEqual({
      timeout: TIMEOUT_MS,
    });
  });
});
