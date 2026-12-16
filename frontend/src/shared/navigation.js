// Menús de la cabecera, tomados del menú de la web actual
// (asociacionhuelladecarbono.org). Todo apunta a páginas de esta web salvo el
// Campus; lo que solo existe en la original se enlaza desde cada página.
import { PATHS } from '@/pages/site/paths.js';

const CAMPUS = 'https://www.campushuelladecarbono.org/';

const same = (value) => ({ es: value, ca: value, en: value });

const link = (id, es, ca, en, href) => ({ id, label: { es, ca, en }, href: same(href) });

export const CONTACT_FORM = link(
  'contact-form',
  'Formulario de contacto',
  'Formulari de contacte',
  'Contact form',
  PATHS.contact,
);

const menu = (id, es, ca, en, items) => ({
  id,
  label: { es, ca, en },
  groups: [{ id: `${id}-links`, items }],
});

const faq = (href) => link('faq', 'Preguntas frecuentes', 'Preguntes freqüents', 'FAQ', href);

export const NAV_MENUS = [
  menu('citizens', 'Ciudadanía', 'Ciutadania', 'Citizens', [
    link('start', 'Cómo empezar', 'Com començar', 'How to start', PATHS.citizens),
    link('calculator', 'Calculadora', 'Calculadora', 'Calculator', '/calculadora'),
    link('ecogestos', 'EcoGestos', 'EcoGestos', 'EcoGestos', '/ecogestos'),
    link('training', 'Formación', 'Formació', 'Training', PATHS.campus),
    faq(PATHS.citizensFaq),
  ]),
  menu('entities', 'Entidades', 'Entitats', 'Organisations', [
    link('benefits', 'Cambia tu huella', 'Canvia la teva petjada', 'Change your footprint', PATHS.entities),
    link('mandatory', '¿Es obligatorio?', 'És obligatori?', 'Is it mandatory?', PATHS.mandatory),
    link('measure', 'Medir la huella', 'Mesurar la petjada', 'Measure your footprint', PATHS.measure),
    link('plan', 'Plan de reducción', 'Pla de reducció', 'Reduction plan', PATHS.reduction),
    link('miteco', 'Registro MITECO', 'Registre MITECO', 'MITECO registry', PATHS.miteco),
    link('risks', 'Riesgos de no actuar', 'Riscos de no actuar', 'Risks of not acting', PATHS.risks),
    faq(PATHS.entitiesFaq),
  ]),
  menu('volunteers', 'Voluntarios', 'Voluntaris', 'Volunteers', [
    link('join', 'Apúntate', 'Fes-te voluntari', 'Join as a volunteer', PATHS.volunteers),
    link('itinerary', 'Itinerario formativo', 'Itinerari formatiu', 'Training itinerary', PATHS.itinerary),
    link('areas', 'Áreas donde colaborar', 'Àrees on col·laborar', 'Areas to collaborate', PATHS.areas),
    faq(PATHS.volunteersFaq),
  ]),
  {
    id: 'ahc',
    label: same('AHC'),
    groups: [
      {
        id: 'about',
        label: { es: 'La Asociación', ca: 'L’Associació', en: 'The Association' },
        items: [
          link('about', 'Quiénes somos', 'Qui som', 'About us', PATHS.association),
          link('team', 'Equipo y política', 'Equip i política', 'Team and policy', PATHS.team),
          link('partners', 'Partners', 'Partners', 'Partners', PATHS.partners),
          link('pact', 'Pacto Europeo por el Clima', 'Pacte Europeu pel Clima', 'European Climate Pact', PATHS.pact),
          link('contact', 'Contacto', 'Contacte', 'Contact', PATHS.contact),
          faq(PATHS.faq),
        ],
      },
      {
        id: 'tools',
        label: { es: 'Herramientas', ca: 'Eines', en: 'Tools' },
        items: [
          link('campus', 'Campus', 'Campus', 'Campus', CAMPUS),
          link('calculator', 'Calculadora', 'Calculadora', 'Calculator', '/calculadora'),
          link('ecogestos', 'EcoGestos', 'EcoGestos', 'EcoGestos', '/ecogestos'),
          link('chatbot', 'Chatbot', 'Xatbot', 'Chatbot', '/chatbot'),
        ],
      },
    ],
  },
];
