import { useRef, useState } from 'react';
import { ask } from './api.js';

// Límites del contrato de POST /api/chatbot/ask.
export const MAX_QUESTION_CHARS = 2000;
export const MAX_ANSWER_CHARS = 8000;
export const MAX_HISTORY_TURNS = 10;

// Solo viajan los intercambios completos: las preguntas que fallaron y los avisos no.
const buildHistory = (messages) =>
  messages
    .flatMap((message, index) => {
      const { role, text, signature, error } = message;
      if (role !== 'assistant' || error || text.length > MAX_ANSWER_CHARS) {
        return [];
      }
      return [
        { role: 'user', text: messages[index - 1].text },
        { role, text, signature },
      ];
    })
    .slice(-MAX_HISTORY_TURNS);

export function useChat(locale) {
  const [messages, setMessages] = useState([]);
  const [sending, setSending] = useState(false);
  const busy = useRef(false);
  // Cambia al reiniciar, para descartar la respuesta de una conversación anterior.
  const conversation = useRef(0);

  const send = async (value) => {
    const question = value.trim();
    if (!question || busy.current) return false;

    busy.current = true;
    const current = conversation.current;
    const history = buildHistory(messages);
    setSending(true);
    setMessages((list) => [...list, { role: 'user', text: question }]);

    let reply;
    try {
      const { answer, signature } = await ask({ question, history, locale });
      reply = { role: 'assistant', text: answer, signature };
    } catch ({ code, retryAfter }) {
      reply = { role: 'assistant', error: { code, retryAfter } };
    }

    if (current === conversation.current) {
      busy.current = false;
      setSending(false);
      setMessages((list) => [...list, reply]);
    }
    return true;
  };

  const reset = () => {
    conversation.current += 1;
    busy.current = false;
    setSending(false);
    setMessages([]);
  };

  return { messages, sending, send, reset };
}
