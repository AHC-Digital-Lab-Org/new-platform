import { useEffect, useRef, useState } from 'react';
import ContactLinks from '@/pages/landing/ContactLinks.jsx';

export default function ContactMenu({ label }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (!rootRef.current.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      onBlur={(event) => {
        if (event.relatedTarget && !rootRef.current.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="contact-menu"
        aria-label={label}
        onClick={() => setOpen((current) => !current)}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-white/90 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white sm:h-auto sm:w-auto sm:px-2 sm:py-2"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-5 w-5"
        >
          <path d="M4 6h16v12H4z" />
          <path d="m4 7 8 6 8-6" />
        </svg>
        <span className="ml-1 hidden text-sm font-medium sm:inline">{label}</span>
      </button>
      {open && (
        <div
          id="contact-menu"
          className="absolute inset-x-2 top-full z-30 rounded-xl border border-line bg-white p-4 text-ink shadow-xl sm:left-auto sm:w-80"
        >
          <ContactLinks
            className="flex-col !items-start gap-y-3 text-sm"
            linkClassName="min-h-6 text-brand-dark hover:underline"
          />
        </div>
      )}
    </div>
  );
}
