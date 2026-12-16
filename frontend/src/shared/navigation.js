// Destinos de los desplegables de la cabecera, tomados del menú de la web actual
// (asociacionhuelladecarbono.org). Las páginas que todavía no existen aquí se
// enlazan a su versión publicada en cada idioma.
const SITE = 'https://www.asociacionhuelladecarbono.org';
const CAMPUS = 'https://www.campushuelladecarbono.org/';

const page = (es, ca, en) => ({
  es: `${SITE}/${es}/`,
  ca: `${SITE}/ca/${ca}/`,
  en: `${SITE}/en/${en}/`,
});

const same = (href) => ({ es: href, ca: href, en: href });

const link = (id, es, ca, en, href) => ({ id, label: { es, ca, en }, href });

export const CONTACT_FORM = link(
  'contact-form',
  'Formulario de contacto',
  'Formulari de contacte',
  'Contact form',
  page(
    'contacto-para-servicios-gratuitos-de-huella-de-carbono',
    'contacta-per-obtenir-serveis-gratuits',
    'contact-for-free-services',
  ),
);

export const NAV_MENUS = [
  {
    id: 'entities',
    label: { es: 'Entidades', ca: 'Entitats', en: 'Organisations' },
    groups: [
      {
        id: 'entities-links',
        items: [
          link('benefits', 'Cambia tu huella', 'Canvia la teva petjada', 'Change your footprint',
            page('cambia_tu_huella_de_carbono', 'canvia-la-teva-petjada-de-carboni', 'change-your-carbon-footprint')),
          link('mandatory', '¿Es obligatorio?', 'És obligatori?', 'Is it mandatory?',
            page(
              'es-obligatorio-calcular-la-huella-de-carbono-para-mi-empresa',
              'es-obligatori-calcular-la-petjada-de-carboni-per-a-la-meva-empresa',
              'is-it-mandatory-for-my-company-to-calculate-its-carbon-footprint',
            )),
          link('measure', 'Medir la huella', 'Mesurar la petjada', 'Measure your footprint',
            page('medicion-de-co2', 'mesura-de-co2', 'co2-measurement')),
          link('plan', 'Plan de reducción', 'Pla de reducció', 'Reduction plan',
            page('plan-de-reduccion', 'pla-de-reduccio', 'reduction-plan')),
          link('miteco', 'Registro MITECO', 'Registre MITECO', 'MITECO registry',
            page('registro-miteco', 'registre-miteco', 'miteco-registration')),
          link('training', 'Curso para empresas', 'Curs per a empreses', 'Course for companies',
            same(`${CAMPUS}local/edwiserpagebuilder/page.php?id=6`)),
          link('faq', 'Dudas comunes', 'Preguntes freqüents', 'FAQ',
            page('entidades-preguntas-frecuentes', 'entitats-preguntes-frequents', 'entities-frequently-asked-questions')),
        ],
      },
    ],
  },
  {
    id: 'volunteers',
    label: { es: 'Voluntarios', ca: 'Voluntaris', en: 'Volunteers' },
    groups: [
      {
        id: 'volunteers-links',
        items: [
          link('join', 'Apúntate', 'Fes-te voluntari', 'Join as a volunteer',
            page(
              'voluntarios-asociacion-huella-de-carbono',
              'voluntaris-associacio-petjada-de-carboni',
              'carbon-footprint-association-volunteers',
            )),
          link('itinerary', 'Itinerario formativo', 'Itinerari formatiu', 'Training itinerary',
            page('itinerario-formativo-de-los-voluntarios', 'itinerari-formatiu-dels-voluntaris', 'volunteer-training-itinerary')),
          link('areas', 'Áreas donde colaborar', 'Àrees on col·laborar', 'Areas to collaborate',
            page(
              'guia-de-areas-de-la-asociacion-donde-colaborar',
              'guia-darees-de-lassociacio-on-collaborar',
              'guide-to-association-areas-where-to-collaborate',
            )),
          link('impact', 'Acciones de impacto', 'Històries d’impacte', 'Impact stories',
            page('voluntarios-historias-de-impacto', 'voluntaris-histories-dimpacte', 'volunteers-impact-stories')),
          link('faq', 'Dudas comunes', 'Preguntes freqüents', 'FAQ',
            page('voluntarios-preguntas-frecuentes', 'voluntaris-preguntes-frequents', 'volunteers-frequently-asked-questions')),
        ],
      },
    ],
  },
  {
    id: 'ahc',
    label: { es: 'AHC', ca: 'AHC', en: 'AHC' },
    groups: [
      {
        id: 'about',
        label: { es: 'La Asociación', ca: 'L’Associació', en: 'The Association' },
        items: [
          link('about', 'Quiénes somos', 'Qui som', 'About us',
            page('la-asociacion', 'lassociacio', 'the-association')),
          link('team', 'Equipo y política', 'Equip i política', 'Team and policies',
            page('equipo-y-politica', 'equip-i-politica', 'team-and-politics')),
          link('partners', 'Partners', 'Partners', 'Partners',
            page('partners-de-la-asociacion', 'partners-de-lassociacio', 'partners-of-the-association')),
          link('pact', 'Pacto Europeo por el Clima', 'Pacte Europeu pel Clima', 'European Climate Pact',
            page(
              'partner-european-climate-pact',
              'associacio-petjada-de-carboni-partner-de-leuropean-climate-pact',
              'carbon-footprint-association-partner-of-the-european-climate-pact',
            )),
        ],
      },
      {
        id: 'tools',
        label: { es: 'Herramientas', ca: 'Eines', en: 'Tools' },
        items: [
          link('campus', 'Campus', 'Campus', 'Campus', same(CAMPUS)),
          link('calculator', 'Calculadora', 'Calculadora', 'Calculator', same('/calculadora')),
          link('ecogestos', 'Ecogestos', 'Ecogestos', 'Ecogestos', same('/ecogestos')),
          link('chatbot', 'Chatbot', 'Xatbot', 'Chatbot', same('/chatbot')),
        ],
      },
    ],
  },
];
