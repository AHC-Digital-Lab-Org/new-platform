import { useEffect, useRef } from 'react';
import { authText } from '@/modules/auth/locale.js';
import { errorText } from '../messages.js';
import LeafMark from './LeafMark.jsx';

const suggestions = [
  '¿Qué es la AHC?',
  '¿Cómo reduzco mi huella?',
  '¿Qué son los EcoGestos?',
];

export default function ChatMessages({ language, messages, sending, onSuggestion }) {
  const t = (value) => authText(value, language);
  const listRef = useRef(null);

  // Desplaza solo la conversación: scrollIntoView movía la página entera al entrar.
  useEffect(() => {
    const list = listRef.current;
    if (messages.length > 0) list.scrollTop = list.scrollHeight;
  }, [messages, sending]);

  return (
    <div
      aria-label={t('Conversación')}
      ref={listRef}
      role="log"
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
                onClick={() => onSuggestion(t(suggestion))}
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
                role={message.error ? 'alert' : undefined}
                className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm sm:max-w-[75%] ${
                  isUser
                    ? 'rounded-br-md bg-brand-dark text-white'
                    : message.error
                      ? 'rounded-bl-md border border-red-200 bg-red-50 text-red-800'
                      : 'rounded-bl-md border border-line bg-white text-ink'
                }`}
              >
                {message.error ? errorText(language, message.error) : message.text}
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
    </div>
  );
}
