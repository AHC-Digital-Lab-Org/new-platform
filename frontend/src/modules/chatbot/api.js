import { api } from '@/shared/api/client.js';

export const ask = ({ question, history, locale }) =>
  api('/chatbot/ask', { method: 'POST', body: { question, history, locale } });
