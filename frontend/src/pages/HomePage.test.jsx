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

    fireEvent.change(screen.getByLabelText(es.header.languageLabel), {
      target: { value: 'en' },
    });

    expect(
      screen.getByRole('heading', { level: 1, name: en.hero.title }),
    ).toBeTruthy();
    expect(document.documentElement.lang).toBe('en');
    expect(window.localStorage.getItem('ahc-landing-language')).toBe('en');
  });

  it('has four primary navigation links and exposes contact and login', () => {
    renderHome();
    const navigation = screen.getByRole('navigation', { name: es.header.navLabel });
    expect([...navigation.querySelectorAll('a')].map((link) => link.getAttribute('href'))).toEqual([
      '/',
      '/ecogestos',
      '/chatbot',
      '/calculadora',
    ]);
    const contactLink = screen.getByRole('link', {
      name: es.header.contactLabel,
    });
    const loginLink = screen.getByRole('link', { name: es.header.login });
    expect(contactLink.getAttribute('href')).toBe(
      'mailto:info@asociacionhuelladecarbono.org',
    );
    expect(loginLink.getAttribute('href')).toBe('/login');
    const header = screen.getByRole('banner');
    expect(header.querySelectorAll('a[href^="tel:"]')).toHaveLength(2);
    expect([...header.querySelectorAll('a[aria-label]')].map((link) => link.getAttribute('href'))).toContain(
      'https://www.facebook.com/asohuecar',
    );
    expect([...header.querySelectorAll('a[aria-label]')].map((link) => link.getAttribute('href'))).toContain(
      'https://www.linkedin.com/company/82264006',
    );
    expect(header.querySelectorAll('a[href^="https://"]')).toHaveLength(2);
    expect(header.querySelectorAll('a[href*="instagram"], a[href*="twitter"], a[href*="x.com"]')).toHaveLength(0);
    expect(header.querySelector('[aria-label="Instagram · próximamente"]')).toBeTruthy();
    expect(header.querySelector('[aria-label="X · próximamente"]')).toBeTruthy();
    const footer = screen.getByRole('contentinfo');
    expect(footer.querySelectorAll('a[href^="tel:"]')).toHaveLength(2);
    expect(footer.querySelectorAll('a[href^="https://"]')).toHaveLength(2);
    expect(footer.querySelector('[aria-label="Instagram · próximamente"]')).toBeTruthy();
    expect(footer.querySelector('[aria-label="X · próximamente"]')).toBeTruthy();
  });

  it('uses the single shared navbar with module links instead of section tabs', () => {
    renderHome();

    expect(screen.getAllByRole('banner')).toHaveLength(1);
    expect(screen.getByRole('link', { name: es.header.home })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Ecogestos' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Chatbot' })).toBeTruthy();
    expect(screen.queryByRole('link', { name: 'Impacto' })).toBeNull();
    expect(screen.getByLabelText(/^Idioma:/)).toBeTruthy();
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
    expect(screen.getByRole('link', { name: es.header.home })).toBeTruthy();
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

  it('exposes coming-soon social icons as labelled images', () => {
    renderHome();
    const icon = screen.getAllByRole('img', { name: `Instagram · ${es.footer.socialComingSoon}` });
    expect(icon.length).toBeGreaterThan(0);
  });

  it('shows the chart placeholder and names the planned chart library', () => {
    renderHome();

    expect(
      screen.getByRole('complementary', {
        name: es.impact.chartsTitle,
      }),
    ).toBeTruthy();
    expect(
      screen.getByText(es.impact.chartLibrary),
    ).toBeTruthy();
  });

  it('places the attributed story before the closing call to action and keeps the full text collapsed', () => {
    renderHome();

    const story = document.getElementById('historia-impacto');
    expect(story).toBeTruthy();
    expect(story.querySelector('article')).toBeTruthy();
    expect(
      screen.getByRole('img', {
        name: es.impactStory.portraitLabel,
      }),
    ).toBeTruthy();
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
