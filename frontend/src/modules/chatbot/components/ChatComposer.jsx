import { authText } from '@/modules/auth/locale.js';
import { chatText } from '../messages.js';
import { MAX_QUESTION_CHARS } from '../useChat.js';

export default function ChatComposer({ language, question, sending, onChange, onSubmit }) {
  const t = (value) => authText(value, language);
  const canSend = question.trim().length > 0 && !sending;

  return (
    <form onSubmit={onSubmit} className="border-t border-line bg-white p-3 sm:p-4">
      <label htmlFor="chatbot-question" className="sr-only">
        {t('Escribe tu pregunta')}
      </label>
      <div className="flex items-end gap-2 rounded-2xl border border-line bg-paper/50 p-2 transition focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20">
        <input
          id="chatbot-question"
          type="text"
          autoComplete="off"
          maxLength={MAX_QUESTION_CHARS}
          value={question}
          onChange={(event) => onChange(event.target.value)}
          placeholder={t('Pregunta algo sobre la web…')}
          className="min-w-0 flex-1 bg-transparent px-1 py-2 sm:px-2 text-sm text-ink outline-none placeholder:text-brand-title/70"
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
      <p className="mt-2 px-1 text-xs text-brand-title">{chatText(language).privacy}</p>
    </form>
  );
}
