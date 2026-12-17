import { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router';
import { useAuth } from '@/modules/auth/AuthContext.jsx';
import { getContent } from '@/pages/landing/content/index.js';
import { useLandingLanguage } from '@/pages/landing/useLandingLanguage.js';
import { authText } from '@/modules/auth/locale.js';
import LandingFooter from '@/pages/landing/LandingFooter.jsx';
import ContactMenu from './ContactMenu.jsx';
import LanguageMenu from './LanguageMenu.jsx';
import NavMenus from './NavMenus.jsx';
import NextStep from './NextStep.jsx';
import { getSite } from '@/pages/site/content/index.js';
import { PATHS } from '@/pages/site/paths.js';

const triggerClass =
  'inline-flex h-9 items-center gap-1 rounded-lg px-2 text-sm font-semibold text-white/90 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white aria-expanded:bg-white/20 aria-expanded:text-white';

const navLinkClass = ({ isActive }) =>
  `rounded-lg px-2 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:!-outline-offset-2 focus-visible:outline-white sm:px-3 ${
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

  useEffect(() => {
    // Sin esto, al cambiar de página se conserva el scroll de la anterior.
    document.documentElement.scrollTo?.({ top: 0, behavior: 'instant' });
  }, [pathname]);

  // Va después de useLandingLanguage para que el título de la página prevalezca.
  useEffect(() => {
    const path = pathname.replace(/\/$/, '');
    const id = Object.keys(PATHS).find((key) => PATHS[key] === path);
    document.title = id
      ? `${getSite(language).pages[id].title} · ${content.brandName}`
      : content.documentTitle;
  }, [pathname, language, content]);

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
        <div className="relative mx-auto flex max-w-6xl flex-wrap items-center gap-x-2 gap-y-2 px-3 py-2 sm:gap-x-5 sm:px-4 sm:py-3">
          <Link
            to="/"
            aria-label={content.brandName}
            className="flex min-w-9 flex-1 items-center gap-2 xl:flex-none"
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-sm font-black text-brand-title sm:h-11 sm:w-11"
            >
              AHC
            </span>
            <span
              className={`max-w-32 text-xs font-bold leading-tight sm:max-w-48 sm:text-sm xl:max-w-36 ${
                status === 'authenticated' ? 'hidden md:block' : 'max-[379px]:hidden'
              }`}
            >
              {content.brandName}
            </span>
          </Link>

          <nav
            key={pathname}
            aria-label={content.header.navLabel}
            className="order-3 flex w-full flex-wrap items-center gap-1 sm:gap-2 xl:order-none xl:ml-auto xl:w-auto"
          >
            <NavMenus
              language={language}
              buttonClassName={`${triggerClass} border border-white/40 max-[399px]:px-1.5 max-[399px]:text-xs max-[399px]:[&>svg]:hidden sm:px-3`}
            />
          </nav>

          <div className="ml-auto flex min-w-0 flex-wrap items-center justify-end gap-1 sm:gap-2 xl:ml-0">
            <ContactMenu
              key={pathname}
              label={content.header.contactLabel}
              language={language}
              buttonClassName={triggerClass}
            />
            <LanguageMenu
              label={content.header.languageLabel}
              language={language}
              onChange={setLanguage}
              buttonClassName={triggerClass}
            />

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
        <NextStep pathname={pathname} status={status} language={language} />
      </main>
      {!isHome && <LandingFooter content={content.footer} />}
      {pathname !== '/chatbot' && (
        <Link
          to="/chatbot"
          aria-label={content.tools.items.find((item) => item.id === 'assistant').title}
          title={content.tools.items.find((item) => item.id === 'assistant').title}
          className="fixed bottom-4 right-4 z-30 flex size-14 items-center justify-center rounded-full border-2 border-white bg-brand-dark text-white shadow-lg hover:bg-ink focus-visible:outline-2 focus-visible:outline-brand-dark"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
            className="size-7"
          >
            <path d="M4 5h16v11H9l-5 4z" />
          </svg>
        </Link>
      )}
    </div>
  );
}
