import { useRef } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router';
import { useAuth } from '@/modules/auth/AuthContext.jsx';
import { CONTACT } from '@/pages/landing/facts.js';
import {
  getContent,
  LANGUAGES,
} from '@/pages/landing/content/index.js';
import { useLandingLanguage } from '@/pages/landing/useLandingLanguage.js';
import { authText } from '@/modules/auth/locale.js';
import LandingFooter from '@/pages/landing/LandingFooter.jsx';
import ContactLinks from '@/pages/landing/ContactLinks.jsx';

const navLinkClass = ({ isActive }) =>
  `rounded-lg px-2 py-2 text-sm font-semibold transition-colors sm:px-3 ${
    isActive
      ? 'bg-white/20 text-white'
      : 'text-white/90 hover:bg-white/10 hover:text-white'
  }`;

export default function Layout() {
  const { status, user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const [language, setLanguage] = useLandingLanguage();
  const content = getContent(language);
  const isHome = pathname === '/';

  const onLogout = () => {
    logout();
    navigate('/');
  };

  const skipToContent = (event) => {
    event.preventDefault();
    mainRef.current?.focus();
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <a
        href="#contenido"
        onClick={skipToContent}
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-40 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-brand-dark"
      >
        {content.header.skipLink}
      </a>
      <header className="sticky top-0 z-20 border-b border-brand-dark/20 bg-brand-title text-white shadow-sm">
        <div className="border-b border-white/10 bg-brand-dark/25">
          <ContactLinks
            className="mx-auto max-w-6xl px-3 py-1.5 text-[10px] sm:gap-x-5 sm:px-4 sm:text-xs"
            linkClassName="text-white/85 transition hover:text-white"
            comingSoonLabel={content.footer.socialComingSoon}
          />
        </div>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-2 gap-y-2 px-3 py-2 sm:gap-x-5 sm:px-4 sm:py-3">
          <Link
            to="/"
            aria-label={content.brandName}
            className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none"
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-sm font-black text-brand-title sm:h-11 sm:w-11"
            >
              AHC
            </span>
            <span className="max-w-32 text-xs font-bold leading-tight sm:max-w-48 sm:text-sm">
              {content.brandName}
            </span>
          </Link>

          <nav
            aria-label={content.header.navLabel}
            className="order-3 -mx-1 flex w-full items-center gap-1 overflow-x-auto whitespace-nowrap pb-0.5 sm:order-none sm:ml-auto sm:mx-0 sm:w-auto sm:overflow-visible"
          >
            <NavLink to="/" end className={navLinkClass}>
              {content.header.home}
            </NavLink>
            <NavLink to="/ecogestos" className={navLinkClass}>
              Ecogestos
            </NavLink>
            <NavLink to="/chatbot" className={navLinkClass}>
              Chatbot
            </NavLink>
            <NavLink to="/calculadora" className={navLinkClass}>
              Calculadora
            </NavLink>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-1 sm:ml-0 sm:gap-2">
            <a
              href={`mailto:${CONTACT.email}`}
              aria-label={content.header.contactLabel}
              title={content.header.contactLabel}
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
              <span className="ml-1 hidden text-sm font-medium sm:inline">
                {content.header.contactLabel}
              </span>
            </a>

            <label className="sr-only" htmlFor="site-language">
              {content.header.languageLabel}
            </label>
            <div className="relative flex h-9 items-center rounded-lg px-1.5 hover:bg-white/10 focus-within:ring-2 focus-within:ring-white/70">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="pointer-events-none h-4 w-4 shrink-0 text-white/80"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
              </svg>
              <select
                id="site-language"
                aria-label={`${content.header.languageLabel}: ${language.toUpperCase()}`}
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
                className="w-10 cursor-pointer appearance-none bg-transparent pl-1 text-xs font-bold text-white outline-none sm:w-12 sm:text-sm"
              >
                {LANGUAGES.map(({ code, shortLabel }) => (
                  <option key={code} value={code} lang={code} className="bg-white text-ink">
                    {shortLabel}
                  </option>
                ))}
              </select>
              <svg
                aria-hidden="true"
                viewBox="0 0 12 12"
                fill="currentColor"
                className="pointer-events-none h-3 w-3 text-white/70"
              >
                <path d="m2 4 4 4 4-4z" />
              </svg>
            </div>

            {status === 'authenticated' && (
              <>
                <span className="hidden max-w-28 truncate text-sm text-white/90 lg:inline">
                  {authText('Hola, {alias}', language, { alias: user.alias })}
                </span>
                <NavLink to="/security" className={navLinkClass}>
                  {authText('Seguridad', language)}
                </NavLink>
                <button
                  type="button"
                  onClick={onLogout}
                  className="rounded-lg px-2 py-2 text-xs font-semibold text-white/90 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white sm:px-3 sm:text-sm"
                >
                  {authText('Cerrar sesión', language)}
                </button>
              </>
            )}
            {status === 'anonymous' && (
              <>
                {pathname === '/login' ? (
                  <NavLink
                    to="/register"
                    className="rounded-lg bg-white px-3 py-2 text-xs font-bold text-brand-title hover:bg-soft focus-visible:outline-2 focus-visible:outline-white sm:text-sm"
                  >
                    {authText('Crear cuenta', language)}
                  </NavLink>
                ) : pathname === '/register' ? (
                  <NavLink to="/login" className={navLinkClass}>
                    {content.header.login}
                  </NavLink>
                ) : (
                  <>
                    <NavLink to="/login" className={navLinkClass}>
                      {content.header.login}
                    </NavLink>
                    <NavLink
                      to="/register"
                      className="hidden rounded-lg bg-white px-3 py-2 text-sm font-bold text-brand-title hover:bg-soft focus-visible:outline-2 focus-visible:outline-white sm:inline-flex"
                    >
                      {authText('Crear cuenta', language)}
                    </NavLink>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </header>
      <main
        id="contenido"
        ref={mainRef}
        tabIndex={-1}
        className={
          isHome
            ? 'flex-1 outline-none'
            : 'mx-auto w-full max-w-6xl flex-1 px-4 py-8 outline-none'
        }
      >
        <Outlet context={{ language, setLanguage }} />
      </main>
      {!isHome && <LandingFooter content={content.footer} />}
    </div>
  );
}
