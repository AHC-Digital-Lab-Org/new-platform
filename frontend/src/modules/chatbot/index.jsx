import { useState } from 'react';
import { useOutletContext } from 'react-router';
import { authText } from '@/modules/auth/locale.js';
import ChatComposer from './components/ChatComposer.jsx';
import ChatMessages from './components/ChatMessages.jsx';
import LeafMark from './components/LeafMark.jsx';
import { chatText } from './messages.js';
import { useChat } from './useChat.js';

export default function Chatbot() {
  const { language = 'es' } = useOutletContext();
  const t = (value) => authText(value, language);
  const { messages, sending, send, reset } = useChat(language);
  const [question, setQuestion] = useState('');

  const onSubmit = (event) => {
    event.preventDefault();
    if (!question.trim() || sending) return;
    setQuestion('');
    void send(question);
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
        <div className="flex flex-wrap items-center gap-3 border-b border-line bg-gradient-to-r from-soft to-white px-4 py-3 sm:px-6 sm:py-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-brand-dark text-white shadow-sm">
            <LeafMark className="size-5" />
          </span>
          <div className="min-w-0 flex-1 basis-40">
            <h2 className="font-bold leading-tight text-ink">{t('Asistente virtual AHC')}</h2>
            <p className="text-xs text-brand-title">{t('En línea para ayudarte')}</p>
          </div>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={reset}
              className="ml-auto shrink-0 rounded-full border border-line bg-white px-3 py-2 text-xs font-semibold text-brand-dark hover:border-brand hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
            >
              {chatText(language).newConversation}
            </button>
          )}
        </div>

        <ChatMessages
          language={language}
          messages={messages}
          sending={sending}
          onSuggestion={setQuestion}
        />
        <ChatComposer
          language={language}
          question={question}
          sending={sending}
          onChange={setQuestion}
          onSubmit={onSubmit}
        />
      </div>
    </section>
  );
}
