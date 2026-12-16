import { Link } from 'react-router';
import { CONTACT, LINKS } from './facts.js';
import ContactLinks from './ContactLinks.jsx';

export default function LandingFooter({ content }) {
  return (
    <footer id="contacto" className="bg-ink py-5 text-white sm:py-6">
      <div className="mx-auto grid max-w-6xl gap-3 px-4 sm:grid-cols-[1.1fr_1fr] sm:gap-5 md:items-start">
        <div>
          <h2 className="text-base font-bold">{content.contactTitle}</h2>
          <ContactLinks
            className="mt-2 gap-x-3 text-xs leading-5 sm:text-sm"
            linkClassName="text-white/85 underline underline-offset-2 hover:text-white"
          />
          <ul className="mt-1 grid grid-cols-2 gap-x-4 gap-y-1 text-xs leading-5 sm:text-sm">
            <li className="col-span-2">
              <span className="font-semibold">{content.addressLabel}: </span>{' '}
              {CONTACT.address}
            </li>
          </ul>
        </div>
        <div className="space-y-2 text-xs leading-5 sm:text-sm">
          <p className="flex flex-wrap gap-x-4 gap-y-1 font-semibold">
            <Link to="/contacto" className="underline underline-offset-2 hover:text-white">
              {content.contactTitle}
            </Link>
            <Link to="/preguntas-frecuentes" className="underline underline-offset-2 hover:text-white">
              {content.faqLabel}
            </Link>
          </p>
          <p>{content.support}</p>
          <p>
            <a
              href={LINKS.climatePact}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-white"
            >
              {content.pact}
            </a>
          </p>
        </div>
      </div>
      {/* El margen inferior evita que el botón flotante tape el final de la página. */}
      <div className="mx-auto mt-3 flex max-w-6xl flex-wrap gap-x-4 gap-y-1 border-t border-white/15 px-4 pb-16 pt-2 text-[11px] text-white/65 sm:mt-4 sm:text-xs">
        <p>{content.rights}</p>
        {['legal', 'privacy', 'cookies'].map((page) => (
          <a
            key={page}
            href={LINKS[page][content.language]}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-white"
          >
            {content[`${page}Label`]}
          </a>
        ))}
      </div>
    </footer>
  );
}
