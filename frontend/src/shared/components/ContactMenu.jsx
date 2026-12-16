import SmartLink from '@/pages/landing/SmartLink.jsx';
import ContactLinks from '@/pages/landing/ContactLinks.jsx';
import { CONTACT_FORM } from '@/shared/navigation.js';
import Dropdown from './Dropdown.jsx';

export default function ContactMenu({ label, language, buttonClassName }) {
  return (
    <Dropdown
      ariaLabel={label}
      align="right"
      panelClassName="sm:w-80"
      buttonClassName={buttonClassName}
      trigger={
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-5 w-5 shrink-0"
          >
            <path d="M4 6h16v12H4z" />
            <path d="m4 7 8 6 8-6" />
          </svg>
          <span className="hidden sm:inline">{label}</span>
        </>
      }
    >
      <div className="p-2">
        <SmartLink
          href={CONTACT_FORM.href[language]}
          className="mb-3 flex justify-center rounded-lg bg-brand-dark px-4 py-2 text-sm font-bold text-white hover:bg-ink"
        >
          {CONTACT_FORM.label[language]}
        </SmartLink>
        <ContactLinks
          className="flex-col !items-start gap-y-3 text-sm [&>span]:border-0 [&>span]:pl-0"
          linkClassName="min-h-6 text-brand-dark hover:underline"
        />
      </div>
    </Dropdown>
  );
}
