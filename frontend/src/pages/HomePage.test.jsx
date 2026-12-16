import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import Layout from '@/shared/components/Layout.jsx';
import HomePage from './HomePage.jsx';
import { en } from './landing/content/en.js';
import { es } from './landing/content/es.js';

vi.mock('@/modules/auth/AuthContext.jsx', () => ({
  useAuth: () => ({ status: 'anonymous', user: null, logout: vi.fn() }),
}));

const renderHome = () =>
  render(
    <MemoryRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );

const chooseLanguage = (name) => {
  fireEvent.click(screen.getByRole('button', { name: /^(Idioma|Language):/ }));
  fireEvent.click(screen.getByRole('button', { name }));
};

describe('HomePage', () => {
  beforeEach(() => {
    window.localStorage.setItem('ahc-landing-language', 'es');
  });

  afterEach(() => {
    cleanup();
    window.localStorage.clear();
    document.documentElement.lang = 'en';
    document.title = 'Web Platform';
  });

  it('renders the proposed sections in order', () => {
    renderHome();

    const sections = [...document.querySelectorAll('main section')].map(
      (section) => section.id,
    );
    expect(sections).toEqual([
      'inicio',
      'impacto',
      'a-quien',
      'como-funciona',
      'herramientas',
      'historia-impacto',
      'cierre',
    ]);
  });

  it('uses the saved language and switches content and document language', () => {
    renderHome();
    expect(
      screen.getByRole('heading', { level: 1, name: es.hero.title }),
    ).toBeTruthy();

    chooseLanguage('English');

    expect(
      screen.getByRole('heading', { level: 1, name: en.hero.title }),
    ).toBeTruthy();
    expect(document.documentElement.lang).toBe('en');
    expect(window.localStorage.getItem('ahc-landing-language')).toBe('en');

    fireEvent.click(screen.getByRole('button', { name: 'Language: English' }));
    expect(screen.getByRole('button', { name: 'English' }).getAttribute('aria-current')).toBe('true');
  });

  const openMenu = (name) => {
    const button = screen.getByRole('button', { name });
    fireEvent.click(button);
    return document.getElementById(button.getAttribute('aria-controls'));
  };
  const hrefsOf = (element) =>
    [...element.querySelectorAll('a')].map((link) => link.getAttribute('href'));

  it('has only the three menus of the sketch in the primary navigation', () => {
    renderHome();
    const navigation = screen.getByRole('navigation', { name: es.header.navLabel });
    expect([...navigation.querySelectorAll('button')].map((button) => button.textContent)).toEqual([
      'Entidades',
      'Voluntarios',
      'AHC',
    ]);
    expect(navigation.querySelectorAll('a')).toHaveLength(0);
    expect(screen.getByRole('link', { name: es.header.login }).getAttribute('href')).toBe('/login');
  });

  it('keeps one menu open at a time with the destinations of the current site', () => {
    renderHome();

    const entities = openMenu('Entidades');
    expect(hrefsOf(entities)).toContain(
      'https://www.asociacionhuelladecarbono.org/registro-miteco/',
    );

    const volunteersButton = screen.getByRole('button', { name: 'Voluntarios' });
    fireEvent.pointerDown(volunteersButton);
    fireEvent.click(volunteersButton);
    expect(entities.isConnected).toBe(false);
    expect(volunteersButton.getAttribute('aria-expanded')).toBe('true');
    expect(hrefsOf(document.getElementById(volunteersButton.getAttribute('aria-controls')))).toContain(
      'https://www.asociacionhuelladecarbono.org/itinerario-formativo-de-los-voluntarios/',
    );

    expect(hrefsOf(openMenu('AHC'))).toEqual(
      expect.arrayContaining(['/calculadora', '/ecogestos', '/chatbot']),
    );
  });

  it('closes a menu with Escape, on focus leaving and after choosing a link', () => {
    renderHome();
    const button = screen.getByRole('button', { name: 'AHC' });

    openMenu('AHC');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(button);

    openMenu('AHC');
    fireEvent.blur(button, { relatedTarget: screen.getByRole('link', { name: es.header.login }) });
    expect(button.getAttribute('aria-expanded')).toBe('false');

    const panel = openMenu('AHC');
    fireEvent.click(panel.querySelector('a[href="/calculadora"]'));
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('translates the menus and points them to the pages of each language', () => {
    renderHome();
    chooseLanguage('Català');

    expect(screen.getByRole('button', { name: 'Voluntaris' })).toBeTruthy();
    expect(hrefsOf(openMenu('Entitats'))).toContain(
      'https://www.asociacionhuelladecarbono.org/ca/registre-miteco/',
    );
  });

  it('offers the contact form and every direct channel in the contact menu', () => {
    renderHome();
    const panel = openMenu(es.header.contactLabel);

    expect(hrefsOf(panel)).toEqual(expect.arrayContaining([
      'https://www.asociacionhuelladecarbono.org/contacto-para-servicios-gratuitos-de-huella-de-carbono/',
      'mailto:info@asociacionhuelladecarbono.org',
      'https://www.facebook.com/asohuecar',
      'https://www.linkedin.com/company/asociacionhuelladecarbono/',
      'https://www.instagram.com/asociacionhuelladecarbono/',
      'https://x.com/A_HuellaCarbono',
    ]));
    expect(panel.querySelectorAll('a[href^="tel:"]')).toHaveLength(2);
  });

  it('opens the contact menu and closes it with Escape, restoring focus', () => {
    renderHome();
    const button = screen.getByRole('button', { name: es.header.contactLabel });

    fireEvent.click(button);
    expect(button.getAttribute('aria-expanded')).toBe('true');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(button);
  });

  it('closes the contact menu on an outside click', () => {
    renderHome();
    const button = screen.getByRole('button', { name: es.header.contactLabel });
    fireEvent.click(button);
    fireEvent.pointerDown(document.body);
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('offers a floating assistant button and links the Campus and legal pages', () => {
    renderHome();
    expect(
      screen.getByRole('link', { name: es.tools.items[3].title }).getAttribute('href'),
    ).toBe('/chatbot');
    expect(screen.getByRole('link', { name: 'Abrir el Campus' }).getAttribute('href')).toBe(
      'https://www.campushuelladecarbono.org/',
    );
    expect(screen.getByRole('link', { name: es.footer.privacyLabel }).getAttribute('href')).toBe(
      'https://www.asociacionhuelladecarbono.org/politica-de-privacidad/',
    );
  });

  it('uses the single shared navbar instead of section tabs', () => {
    renderHome();

    expect(screen.getAllByRole('banner')).toHaveLength(1);
    expect(screen.queryByRole('link', { name: 'Impacto' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Idioma: Español' })).toBeTruthy();
  });

  it('uses the same single navbar and palette on the auth route', () => {
    render(
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/login" element={<p>Login page</p>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getAllByRole('banner')).toHaveLength(1);
    expect(screen.getByRole('button', { name: 'AHC' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Crear cuenta' })).toBeTruthy();
    expect(screen.queryByRole('link', { name: es.header.login })).toBeNull();
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1);
    expect(screen.getByText(es.footer.rights)).toBeTruthy();
  });

  it('shows the shared footer on module pages without duplicating the landing footer', () => {
    render(
      <MemoryRouter initialEntries={['/chatbot']}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/chatbot" element={<p>Chatbot</p>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText('Chatbot', { selector: 'p' })).toBeTruthy();
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1);
    expect(screen.getByText(es.footer.rights)).toBeTruthy();
  });

  it('labels each impact figure with a term that precedes its value', () => {
    renderHome();
    const list = screen.getByRole('heading', { name: es.impact.title }).parentElement.querySelector('dl');
    const groups = [...list.children];
    expect(groups).toHaveLength(es.impact.labels.length);
    for (const group of groups) {
      expect([...group.children].map((child) => child.tagName)).toEqual(['DT', 'DD']);
    }
  });

  it('shows no placeholders for missing images or charts', () => {
    renderHome();
    expect(document.body.textContent).not.toMatch(/Espacio reservado/);
    expect(screen.queryByRole('complementary', { name: /gráficas/ })).toBeNull();
    expect(screen.queryAllByRole('img')).toHaveLength(0);
  });

  it('sends volunteers to Hacesfalta and keeps the other calls to action on register', () => {
    renderHome();
    const href = (name) => screen.getByRole('link', { name }).getAttribute('href');
    expect(href(es.audiences.items[2].cta.label)).toBe(
      'https://www.hacesfalta.org/oportunidades/Default.aspx?fCategorias=&clave=asociacion+huella+de+carbono',
    );
    for (const label of [es.hero.primaryCta.label, es.audiences.items[0].cta.label, es.closing.cta.label]) {
      expect(href(label)).toBe('/register');
    }
  });

  it('places the attributed story before the closing call to action and keeps the full text collapsed', () => {
    renderHome();

    const story = document.getElementById('historia-impacto');
    expect(story).toBeTruthy();
    expect(story.querySelector('article')).toBeTruthy();
    expect(screen.getByText(es.impactStory.shortSummary)).toBeTruthy();
    expect(screen.getByText(es.impactStory.restorationNote)).toBeTruthy();
    const details = screen.getByText(es.impactStory.restorationNote).closest('details');
    expect(details.open).toBe(false);
    fireEvent.click(details.querySelector('summary'));
    const storyParagraph = story.querySelectorAll('details p')[1];
    expect(
      [...storyParagraph.querySelectorAll('strong')].map((item) => item.textContent),
    ).toEqual(['500', '63.528', '381.188 m²']);
    expect(storyParagraph.querySelector('strong').className).toContain('text-brand-dark');
    expect(
      screen.getByRole('link', { name: es.impactStory.contactCta }).getAttribute('href'),
    ).toBe('#contacto');
    expect(story.querySelectorAll('dl > div')).toHaveLength(5);
    expect(story.querySelector('dl dd').textContent).toBe('63.528');
    expect(document.getElementById('herramientas').compareDocumentPosition(story) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(story.compareDocumentPosition(document.getElementById('cierre')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});
