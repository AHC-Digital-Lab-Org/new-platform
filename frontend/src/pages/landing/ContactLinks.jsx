import { CONTACT } from './facts.js';

function ContactIcon({ type, className = 'size-3.5' }) {
  const paths = {
    phone: <path d="M5 3h2l1.2 4-1.6 1.2a13 13 0 0 0 5.2 5.2L13 11.8 17 13v2a2 2 0 0 1-2.2 2A14 14 0 0 1 3 5.2 2 2 0 0 1 5 3Z" />,
    email: (
      <>
        <rect x="2.5" y="4" width="13" height="10" rx="1.5" />
        <path d="m3.5 5 5.5 4 5.5-4" />
      </>
    ),
    facebook: <path d="M9.3 16V9.2H7V6.5h2.3V4.8C9.3 2.5 10.7 1 13 1c1.1 0 2 .1 2.2.1v2.5h-1.5c-1.2 0-1.4.6-1.4 1.4v1.5h2.8l-.4 2.7h-2.4V16z" />,
    linkedin: <path d="M3 5.5A1.5 1.5 0 1 0 3 2.5a1.5 1.5 0 0 0 0 3ZM1.7 7h2.6v9H1.7zm4.2 0h2.5v1.2h.1A2.8 2.8 0 0 1 11 6.8c2.7 0 3.2 1.8 3.2 4.1V16h-2.6v-4.5c0-1.1 0-2.4-1.5-2.4s-1.7 1.2-1.7 2.3V16H5.9z" />,
    instagram: (
      <>
        <rect x="2.5" y="2.5" width="13" height="13" rx="4" />
        <circle cx="9" cy="9" r="3" />
        <circle cx="13.2" cy="4.8" r=".7" fill="currentColor" stroke="none" />
      </>
    ),
    x: <path d="M18.9 2h-3.7l-4.3 5.3L7.2 2H1l7 9.2L1.1 22h3.7l4.8-5.9 4.4 5.9h6.2l-7.3-9.6L18.9 2Zm-3.3 18h-2L4.3 4h2.1l9.2 16Z" />,
  };

  const isFilled = type === 'facebook' || type === 'linkedin' || type === 'x';

  return (
    <svg
      aria-hidden="true"
      viewBox={type === 'x' ? '0 0 20 24' : type === 'facebook' ? '0 0 18 18' : type === 'linkedin' ? '0 0 16 18' : '0 0 18 18'}
      fill={isFilled ? 'currentColor' : 'none'}
      stroke={type === 'phone' || type === 'email' || type === 'instagram' ? 'currentColor' : undefined}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths[type]}
    </svg>
  );
}

export default function ContactLinks({
  className = '',
  linkClassName = '',
  comingSoonLabel,
}) {
  return (
    <div className={`flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1 ${className}`}>
      {CONTACT.phones.map((phone) => (
        <a
          key={phone.href}
          href={phone.href}
          className={`inline-flex items-center gap-1.5 whitespace-nowrap ${linkClassName}`}
        >
          <ContactIcon type="phone" />
          {phone.label}
        </a>
      ))}
      <a
        href={`mailto:${CONTACT.email}`}
        className={`inline-flex min-w-0 max-w-full basis-full items-center gap-1.5 sm:basis-auto ${linkClassName}`}
      >
        <ContactIcon type="email" />
        <span className="truncate">{CONTACT.email}</span>
      </a>
      <span className="flex items-center gap-2 border-l border-current/20 pl-3">
        {CONTACT.social.map(({ label, href, network }) =>
          href ? (
            <a
              key={network}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className={`inline-flex size-6 items-center justify-center rounded-full transition hover:bg-current/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${linkClassName}`}
            >
              <ContactIcon type={network} className="size-3.5" />
            </a>
          ) : (
            <span
              key={network}
              role="img"
              aria-label={`${label} · ${comingSoonLabel}`}
              title={`${label} · ${comingSoonLabel}`}
              className="inline-flex size-6 items-center justify-center rounded-full text-current/45"
            >
              <ContactIcon type={network} className="size-3.5" />
            </span>
          ),
        )}
      </span>
    </div>
  );
}
