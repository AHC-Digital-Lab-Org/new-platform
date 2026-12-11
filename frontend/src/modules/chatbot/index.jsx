import { useEffect, useRef, useState } from 'react';
import { useOutletContext } from 'react-router';
import { authText } from '@/modules/auth/locale.js';
import { ask } from './api.js';

const suggestions = [
  '¿Qué es la AHC?',
  '¿Cómo reduzco mi huella?',
  '¿Qué son los EcoGestos?',
];

function LeafMark({ className = 'size-5' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className={className}
    >
      <path d="M20 4c-8 0-13 3.8-13 10a6 6 0 0 0 6 6c6.2 0 7-8 7-16Z" />
      <path d="M4 21c2-5 5.5-8.5 11-12" />
    </svg>
  );
}

export default function Chatbot() {
  const { language = 'es' } = useOutletContext();
  const t = (value) => authText(value, language);
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState('');
  const [sending, setSending] = useState(false);
  const messageEndRef = useRef(null);
  const canSend = question.trim().length > 0 && !sending;

  useEffect(() => {
    messageEndRef.current?.scrollIntoView?.({ behavior: 'smooth' });
  }, [messages, sending]);

  const sendQuestion = async (value) => {
    const text = value.trim();
    if (!text || sending) return;

    setQuestion('');
    setSending(true);
    setMessages((current) => [...current, { role: 'user', text }]);
    try {
      const { answer } = await ask(text);
      setMessages((current) => [...current, { role: 'assistant', text: answer }]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: 'assistant',
          text: error.message || t('No se pudo enviar el mensaje.'),
          error: true,
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const onSubmit = (event) => {
    event.preventDefault();
    void sendQuestion(question);
  };

  return (
    <section className="mx-auto max-w-4xl py-2 sm:py-6">
      <header className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-7">
        <div>
          <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-soft px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-dark">
            <LeafMark className="size-4" />
            {t('Asistente virtual AHC')}
          </p>
          <h1 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
            {t('Tu asistente sobre sostenibilidad')}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-brand-title sm:text-base">
            {t('Resuelve tus dudas sobre la huella de carbono y cómo pasar a la acción.')}
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-3 py-1.5 text-xs font-semibold text-brand-title shadow-sm">
          <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
          {t('En línea para ayudarte')}
        </span>
      </header>

      <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-xl shadow-brand-title/10">
        <div className="flex items-center gap-3 border-b border-line bg-gradient-to-r from-soft to-white px-4 py-3 sm:px-6 sm:py-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-brand-dark text-white shadow-sm">
            <LeafMark className="size-5" />
          </span>
          <div className="min-w-0">
            <h2 className="truncate font-bold text-ink">{t('Asistente virtual AHC')}</h2>
            <p className="text-xs text-brand-title">{t('En línea para ayudarte')}</p>
          </div>
        </div>

        <div
          aria-label={t('Conversación')}
          aria-live="polite"
          className="flex h-[min(58vh,34rem)] min-h-80 flex-col gap-4 overflow-y-auto bg-gradient-to-b from-paper/40 to-white p-4 sm:p-6"
        >
          {messages.length === 0 ? (
            <div className="m-auto w-full max-w-lg py-6 text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-soft text-brand-dark">
                <LeafMark className="size-7" />
              </span>
              <h3 className="mt-4 text-xl font-bold text-ink">
                {t('Hola, ¿en qué puedo ayudarte?')}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-brand-title">
                {t('Pregúntame sobre la AHC, la huella de carbono o los EcoGestos.')}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => setQuestion(t(suggestion))}
                    className="rounded-full border border-line bg-white px-3 py-2 text-left text-xs font-medium text-brand-dark shadow-sm transition hover:border-brand hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark sm:text-sm"
                  >
                    {t(suggestion)}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((message, index) => {
              const isUser = message.role === 'user';
              return (
                <div
                  key={`${message.role}-${index}`}
                  className={`flex items-end gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-soft text-brand-dark">
                      <LeafMark className="size-4" />
                    </span>
                  )}
                  <p
                    className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm sm:max-w-[75%] ${
                      isUser
                        ? 'rounded-br-md bg-brand-dark text-white'
                        : message.error
                          ? 'rounded-bl-md border border-red-200 bg-red-50 text-red-800'
                          : 'rounded-bl-md border border-line bg-white text-ink'
                    }`}
                  >
                    {message.text}
                  </p>
                  {isUser && (
                    <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-sand text-xs font-bold text-ink">
                      {t('Tú').slice(0, 1)}
                    </span>
                  )}
                </div>
              );
            })
          )}
          {sending && (
            <div role="status" className="flex items-end gap-2.5">
              <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-soft text-brand-dark">
                <LeafMark className="size-4" />
              </span>
              <p className="rounded-2xl rounded-bl-md border border-line bg-white px-4 py-3 text-sm text-brand-title shadow-sm">
                {t('El asistente está preparando una respuesta…')}
              </p>
            </div>
          )}
          <div ref={messageEndRef} />
        </div>

        <form onSubmit={onSubmit} className="border-t border-line bg-white p-3 sm:p-4">
          <label htmlFor="chatbot-question" className="sr-only">
            {t('Escribe tu pregunta')}
          </label>
          <div className="flex items-end gap-2 rounded-2xl border border-line bg-paper/50 p-2 transition focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20">
            <input
              id="chatbot-question"
              type="text"
              autoComplete="off"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder={t('Pregunta algo sobre la web…')}
              className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-ink outline-none placeholder:text-brand-title/70"
            />
            <button
              type="submit"
              aria-label={sending ? t('Enviando…') : t('Enviar pregunta')}
              disabled={!canSend}
              className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-dark px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-title focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark disabled:cursor-not-allowed disabled:opacity-45 sm:px-4"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="size-4"
              >
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
              <span className="hidden sm:inline">
                {sending ? t('Enviando…') : t('Enviar')}
              </span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
