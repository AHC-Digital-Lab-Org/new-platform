import { CONTACT } from './facts.js';
import Placeholder from './Placeholder.jsx';
import ContactLinks from './ContactLinks.jsx';

export default function LandingFooter({ content }) {
  return (
    <footer id="contacto" className="scroll-mt-24 bg-ink py-5 text-white sm:py-6">
      <div className="mx-auto grid max-w-6xl gap-3 px-4 sm:grid-cols-[1.1fr_1fr] sm:gap-5 md:grid-cols-[1.15fr_1fr_auto] md:items-start">
        <div>
          <h2 className="text-base font-bold">{content.contactTitle}</h2>
          <ContactLinks
            className="mt-2 gap-x-3 text-xs leading-5 sm:text-sm"
            linkClassName="text-white/85 underline underline-offset-2 hover:text-white"
            comingSoonLabel={content.socialComingSoon}
          />
          <ul className="mt-1 grid grid-cols-2 gap-x-4 gap-y-1 text-xs leading-5 sm:text-sm">
            <li className="col-span-2">
              <span className="font-semibold">{content.addressLabel}: </span>{' '}
              {CONTACT.address}
            </li>
          </ul>
        </div>
        <div className="space-y-2 text-xs leading-5 sm:text-sm">
          <p>{content.support}</p>
          <p>{content.pact}</p>
        </div>
        <Placeholder
          label={content.pactLogoLabel}
          className="flex h-12 w-28 justify-self-start rounded-lg border-white/40 bg-white/10 p-1 text-[10px] leading-tight text-white/80 sm:col-span-2 md:col-span-1 md:w-32"
        />
      </div>
      <p className="mx-auto mt-3 max-w-6xl border-t border-white/15 px-4 pt-2 text-[11px] text-white/65 sm:mt-4 sm:text-xs">
        {content.rights}
      </p>
    </footer>
  );
}
