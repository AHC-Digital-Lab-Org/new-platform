// Destinos externos comunes a los tres idiomas.
const SITE = 'https://www.asociacionhuelladecarbono.org';
const CAMPUS = 'https://www.campushuelladecarbono.org';
const OUTLOOK = 'https://outlook.office365.com/owa/calendar';
const MAIL = '@asociacionhuelladecarbono.org/bookings/';

export const web = (path) => `${SITE}/${path}/`;

export const EXT = {
  // Formularios de Jotform que enlaza la web actual (están en español).
  entityRequest: 'https://form.jotform.com/240944587658372',
  volunteerForm: 'https://form.jotform.com/241191988464367',
  contactForm: 'https://form.jotform.com/261806718572060',
  entityBooking: `${OUTLOOK}/ReservaEntrevistasparaEntidades${MAIL}`,
  volunteerBooking: `${OUTLOOK}/EntrevistasBienvenidaVoluntarios${MAIL}`,
  campus: `${CAMPUS}/`,
  courseCitizens: `${CAMPUS}/course/info.php?id=13`,
  courseEntities: `${CAMPUS}/course/info.php?id=9`,
  courseVolunteers: `${CAMPUS}/local/edwiserpagebuilder/page.php?id=8`,
  courseEcogestos: `${CAMPUS}/course/info.php?id=43`,
  hacesfalta:
    'https://www.hacesfalta.org/oportunidades/Default.aspx?fCategorias=&clave=asociacion+huella+de+carbono',
  climatePact: 'https://climate-pact.europa.eu/asociacion-huella-de-carbono_en',
  miteco: 'https://www.miteco.gob.es/es/cambio-climatico/temas/registro-huella.html',
  mitecoGuidePdf: `${SITE}/wp-content/uploads/2026/04/AHC-Kit-Registro-MITECO-Cero-Coste-Cero-emisiones.pdf`,
  ecogestosPdf: `${SITE}/wp-content/uploads/2025/07/EcoGestos-de-la-AHC-publico-2025.pdf`,
  tourismKit: web('ahc-kit-gratuito-de-turismo-sostenible'),
  digitalGuide: web('guia-de-sostenibilidad-digital-personal'),
  aworld: web('acciones-individuales-actua-ahora-programa-naciones-unidas'),
};
