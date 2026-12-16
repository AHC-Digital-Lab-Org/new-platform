import { LANGUAGES } from '@/pages/landing/content/index.js';
import Dropdown from './Dropdown.jsx';

export default function LanguageMenu({ label, language, onChange, buttonClassName }) {
  const current = LANGUAGES.find(({ code }) => code === language);

  return (
    <Dropdown
      ariaLabel={`${label}: ${current.label}`}
      align="right"
      panelClassName="sm:w-40"
      buttonClassName={buttonClassName}
      trigger={
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="hidden h-4 w-4 shrink-0 min-[360px]:block"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
          </svg>
          {current.shortLabel}
        </>
      }
    >
      <ul>
        {LANGUAGES.map(({ code, label: name }) => (
          <li key={code}>
            <button
              type="button"
              lang={code}
              aria-current={code === language ? 'true' : undefined}
              onClick={() => onChange(code)}
              className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold hover:bg-soft focus-visible:!-outline-offset-2 focus-visible:outline-2 focus-visible:outline-brand-dark aria-[current]:bg-soft aria-[current]:text-brand-dark"
            >
              {name}
              {code === language && <span aria-hidden="true">✓</span>}
            </button>
          </li>
        ))}
      </ul>
    </Dropdown>
  );
}
