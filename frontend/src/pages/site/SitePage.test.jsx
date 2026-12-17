import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import App from '@/App.jsx';
import { NAV_MENUS } from '@/shared/navigation.js';
import { getSite } from './content/index.js';
import { EXT } from './links.js';
import { PATHS } from './paths.js';

vi.mock('@/modules/auth/AuthContext.jsx', () => ({
  useAuth: () => ({ status: 'anonymous', user: null, logout: vi.fn() }),
}));

const open = (path) => {
  window.localStorage.setItem('ahc-landing-language', 'es');
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
};

const hrefs = (value) => {
  if (Array.isArray(value)) return value.flatMap(hrefs);
  if (!value || typeof value !== 'object') return [];
  return Object.entries(value).flatMap(([key, item]) => (key === 'href' ? [item] : hrefs(item)));
};

const shape = (value) => {
  if (Array.isArray(value)) return value.map(shape);
  if (!value || typeof value !== 'object') return typeof value;
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]));
};

const KNOWN = [...Object.values(PATHS), '/calculadora', '/ecogestos', '/register', '/chatbot'];

describe('site pages', () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(cleanup);

  it.each(['ca', 'en'])('%s has the same structure and internal links as es', (language) => {
    expect(shape(getSite(language))).toEqual(shape(getSite('es')));
    const internal = (code) => hrefs(getSite(code)).filter((href) => href.startsWith('/'));
    expect(internal(language)).toEqual(internal('es'));
  });

  it.each(['es', 'ca', 'en'])('%s has no broken internal links', (language) => {
    const menus = hrefs(NAV_MENUS).map((href) => href[language]);
    const internal = [...hrefs(getSite(language)), ...menus].filter((href) => href.startsWith('/'));
    expect(internal.filter((href) => !KNOWN.includes(href))).toEqual([]);
  });

  it.each(Object.entries(PATHS))('renders %s with its title', (id, path) => {
    open(path);
    const { title } = getSite('es').pages[id];
    expect(screen.getByRole('heading', { level: 1, name: title })).toBeTruthy();
    expect(document.title).toBe(`${title} · Asociación Huella de Carbono`);
  });

  it('translates the page and its title when the language changes', () => {
    open(PATHS.miteco);
    fireEvent.click(screen.getByRole('button', { name: /^Idioma:/ }));
    fireEvent.click(screen.getByRole('button', { name: 'English' }));
    expect(screen.getByRole('heading', { level: 1, name: 'MITECO registry' })).toBeTruthy();
    expect(document.title).toBe('MITECO registry · Carbon Footprint Association');
  });

  it('takes an organisation from the information to the Jotform request', () => {
    open(PATHS.entities);
    const link = screen.getByRole('link', { name: /^Solicitar proyecto gratuito/ });
    expect(link.getAttribute('href')).toBe(EXT.entityRequest);
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('takes a volunteer from the itinerary to the appointment', () => {
    open(PATHS.volunteers);
    fireEvent.click(screen.getByRole('link', { name: 'Ver el itinerario' }));
    expect(
      screen.getByRole('link', { name: /^Reservar entrevista/ }).getAttribute('href'),
    ).toBe(EXT.volunteerBooking);
  });
});
