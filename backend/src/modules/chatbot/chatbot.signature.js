import crypto from 'node:crypto';
import { env } from '#infrastructure/config/env.js';

// La conversación vive en el navegador, así que un cliente podría inventar turnos del
// asistente. Cada respuesta se firma y solo se reenvía al modelo si la firma coincide.
const key = crypto
  .createHmac('sha256', env.jwtSecret)
  .update('chatbot-history')
  .digest();

export const sign = (text) =>
  crypto.createHmac('sha256', key).update(text).digest('hex');

export const isSigned = ({ text, signature }) => {
  if (!signature) return false;
  const expected = Buffer.from(sign(text));
  const received = Buffer.from(signature);
  return (
    expected.length === received.length &&
    crypto.timingSafeEqual(expected, received)
  );
};
