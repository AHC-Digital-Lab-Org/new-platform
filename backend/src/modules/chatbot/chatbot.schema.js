import { z } from 'zod';

export const MAX_TEXT_CHARS = 2000;
// Las respuestas del modelo pueden superar el límite de una pregunta.
export const MAX_ANSWER_CHARS = 8000;
export const MAX_HISTORY_TURNS = 10;
export const LOCALES = ['es', 'ca', 'en'];

const text = z.string().trim().min(1).max(MAX_TEXT_CHARS);

const turn = z.discriminatedUnion('role', [
  z.object({ role: z.literal('user'), text }).strict(),
  z
    .object({
      role: z.literal('assistant'),
      text: z.string().trim().min(1).max(MAX_ANSWER_CHARS),
      signature: z.string().max(64).optional(),
    })
    .strict(),
]);

export const askBody = z
  .object({
    question: text,
    history: z.array(turn).max(MAX_HISTORY_TURNS).default([]),
    locale: z.enum(LOCALES).optional(),
  })
  .strict();
