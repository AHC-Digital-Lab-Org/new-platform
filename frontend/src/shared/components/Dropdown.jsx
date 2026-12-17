import { useEffect, useId, useRef, useState } from 'react';

// Desplegable de tipo "disclosure": se abre con clic, Intro o Espacio y se
// cierra con Escape, clic fuera, al salir el foco o al elegir una opción.
// En móvil el panel ocupa el ancho de la cabecera; desde `sm` cuelga del botón.
export default function Dropdown({
  trigger,
  ariaLabel,
  buttonClassName,
  align = 'left',
  panelClassName = 'sm:w-64',
  children,
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const panelId = useId();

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

  const onSelect = (event) => {
    const option = event.target.closest('a, button');
    if (!option) return;
    setOpen(false);
    if (option.tagName === 'BUTTON') buttonRef.current.focus();
  };

  return (
    <div
      ref={rootRef}
      className="sm:relative"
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
        aria-controls={open ? panelId : undefined}
        aria-label={ariaLabel}
        onClick={() => setOpen((current) => !current)}
        className={buttonClassName}
      >
        {trigger}
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          fill="currentColor"
          className={`h-3 w-3 shrink-0 opacity-70 ${open ? 'rotate-180' : ''}`}
        >
          <path d="m2 4 4 4 4-4z" />
        </svg>
      </button>
      {open && (
        <div
          id={panelId}
          onClick={onSelect}
          className={`absolute inset-x-2 top-full z-30 mt-1 max-h-[calc(100dvh-10rem)] overflow-y-auto whitespace-normal rounded-xl border border-line bg-white p-2 text-ink shadow-xl sm:inset-x-auto ${
            align === 'right' ? 'sm:right-0' : 'sm:left-0'
          } ${panelClassName}`}
        >
          {children}
        </div>
      )}
    </div>
  );
}
