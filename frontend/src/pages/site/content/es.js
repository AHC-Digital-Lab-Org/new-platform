import { EXT, web } from '../links.js';
import { PATHS as P } from '../paths.js';

const l = (label, href) => ({ label, href });

const request = l('Solicitar proyecto gratuito', EXT.entityRequest);
const booking = l('Reservar entrevista de 30 minutos', EXT.volunteerBooking);
const entityFlow = {
  label: 'Pasos para entidades',
  current: 0,
  steps: [l('Infórmate', P.entities), l('Solicita el proyecto', EXT.entityRequest)],
};
const volunteerFlow = (current) => ({
  label: 'Pasos para el voluntariado',
  current,
  steps: [l('Conoce', P.volunteers), l('Itinerario', P.itinerary), l('Cita', EXT.volunteerBooking)],
});
const original = (path) => l('Página original completa', web(path));

export const es = {
  ui: {
    newTab: 'se abre en otra pestaña',
    sources: 'Para saber más',
    contactHeading: 'Canales directos',
  },
  next: {
    calculator: {
      title: 'Siguiente paso: reducir',
      text: 'Elige EcoGestos para convertir tu resultado en acciones.',
      cta: l('Elegir EcoGestos', '/ecogestos'),
    },
    ecogestos: {
      title: 'Guarda tu plan',
      text: 'Crea tu cuenta gratuita para conservar tus EcoGestos.',
      cta: l('Crear cuenta', '/register'),
    },
  },
  pages: {
    association: {
      title: 'La Asociación',
      lead: 'ONG sin ánimo de lucro contra el cambio climático. Ayudamos gratis a medir y reducir la huella de carbono con voluntariado, formación y herramientas digitales.',
      sections: [
        { heading: 'Misión', text: 'Ser el referente digital en la gestión de la huella de carbono, conectando voluntariado y empresas mediante formación, recursos en línea y asesoría remota.' },
        { heading: 'Visión', text: 'Una comunidad global de voluntariado virtual que colabora con organizaciones para lograr reducciones de emisiones significativas y medibles.' },
        {
          heading: 'Qué hacemos',
          items: [
            { title: 'Medir', text: 'Informe con las emisiones de tu actividad.', href: P.measure },
            { title: 'Reducir', text: 'Objetivos, acciones y seguimiento.', href: P.reduction },
            { title: 'Compensar', text: 'Opciones para las emisiones residuales, valoradas aparte y con transparencia.' },
            { title: 'Registrar', text: 'Apoyo para inscribir la huella en el MITECO.', href: P.miteco },
          ],
        },
        {
          heading: 'Conócenos',
          items: [
            { title: 'Equipo y política', href: P.team },
            { title: 'Partners', href: P.partners },
            { title: 'Pacto Europeo por el Clima', href: P.pact },
            { title: 'Contacto', href: P.contact },
          ],
        },
      ],
      sources: [original('la-asociacion')],
    },
    team: {
      title: 'Equipo y política',
      lead: 'Una entidad 100 % digital, sin ánimo de lucro, para proteger el medio ambiente ayudando a medir, reducir y compensar la huella de carbono.',
      sections: [
        {
          heading: 'Actividades',
          list: [
            'Formación sobre cambio climático.',
            'Cálculo de huella y planes de reducción.',
            'Apoyo para obtener registros y certificados, como el del MITECO.',
            'Apoyo a la compensación mediante plantación de árboles.',
            'Participación en foros y desarrollo de tecnología ambiental.',
          ],
        },
        {
          heading: 'Equipo principal',
          items: [
            { title: 'Ramiro González', text: 'Presidente y portavoz' },
            { title: 'Daniel Vázquez', text: 'Secretario · medición y compensación' },
            { title: 'Gabriel Sas', text: 'Tesorería y asesoría legal' },
            { title: 'David Carmont', text: 'Vocal · estrategia' },
            { title: 'Carlota Vázquez', text: 'Vocal · TI, arte y formación' },
            { title: 'Cova González', text: 'Vocal · personas' },
          ],
        },
      ],
      sources: [l('Estatutos, fines y política completa', web('equipo-y-politica'))],
    },
    partners: {
      title: 'Partners',
      lead: 'Entidades locales e internacionales nos ayudan con métodos y herramientas digitales.',
      sections: [
        {
          heading: 'Algunas colaboraciones',
          list: [
            'GHG Protocol',
            'MyCO2',
            'Green Project Management (GPM)',
            'EMCC Spain',
            'Solar Impulse Foundation',
            'Sustainable AI Coalition',
          ],
        },
      ],
      actions: [l('Ver todos los partners y logotipos', web('partners-de-la-asociacion'))],
    },
    pact: {
      title: 'Pacto Europeo por el Clima',
      lead: 'La Asociación forma parte de la comunidad del European Climate Pact como Partner desde 2026.',
      sections: [
        {
          heading: 'Nuestras líneas de trabajo',
          items: [
            { title: 'Comprender', text: 'Qué es la huella, sus alcances y qué datos hacen falta.' },
            { title: 'Medir', text: 'Estimar emisiones y construir una primera línea base.' },
            { title: 'Reducir', text: 'Planes realistas y progresivos.' },
          ],
        },
        { heading: 'Alcance de la participación', text: 'No supone un aval jurídico o técnico de la Comisión Europea sobre nuestros contenidos o servicios.' },
      ],
      actions: [l('Ver nuestra ficha en el Pacto', EXT.climatePact), l('Colaborar con la Asociación', P.contact)],
      sources: [original('partner-european-climate-pact')],
    },
    citizens: {
      title: 'Ciudadanía',
      lead: 'Tu huella personal suma las emisiones de tu día a día: transporte, comida, energía en casa y ocio. Mídela y redúcela gratis.',
      actions: [l('Calcular mi huella', '/calculadora')],
      sections: [
        {
          heading: 'Tu recorrido',
          ordered: true,
          items: [
            { title: 'Mide', text: 'Calcula tu huella por categorías.', href: '/calculadora', link: 'Abrir la calculadora' },
            { title: 'Actúa', text: 'Elige EcoGestos adaptados a tu vida.', href: '/ecogestos', link: 'Ver EcoGestos' },
            { title: 'Guarda', text: 'Crea tu cuenta y sigue tu plan.', href: '/register', link: 'Crear cuenta' },
          ],
        },
        {
          heading: 'Aprende y amplía',
          items: [
            { title: 'Curso para ciudadanía', text: 'Formación gratuita en el Campus.', href: EXT.courseCitizens, link: 'Matricularme' },
            { title: 'Turismo sostenible', text: 'Kit para calcular la huella de un viaje.', href: EXT.tourismKit, link: 'Abrir el kit' },
            { title: 'Huella digital', text: 'Guía y calculadora de tu vida digital.', href: EXT.digitalGuide, link: 'Abrir la guía' },
            { title: 'AWorld · ActNow', text: 'Acciones individuales de la campaña de Naciones Unidas.', href: EXT.aworld, link: 'Conocer la plataforma' },
          ],
        },
      ],
      sources: [l('Preguntas frecuentes', P.citizensFaq), original('ciudadanos-y-huella-de-carbono')],
    },
    citizensFaq: {
      title: 'Preguntas frecuentes de ciudadanía',
      lead: 'Lo esencial para empezar.',
      faq: [
        { q: '¿Qué ofrece la Asociación?', a: 'Ayuda gratuita para medir, reducir y compensar tu huella, con herramientas, formación en línea y apoyo.' },
        { q: '¿Cómo calculo mi huella?', a: 'Con la calculadora: repasa vivienda, transporte, vuelos y consumo.', href: '/calculadora', link: 'Abrir la calculadora' },
        { q: '¿La formación es gratuita?', a: 'Sí, todos los cursos del Campus son gratuitos.', href: EXT.campus, link: 'Ir al Campus' },
        { q: '¿Qué es un EcoGesto?', a: 'Una acción concreta, voluntaria y cotidiana que reduce tu impacto.', href: '/ecogestos', link: 'Ver EcoGestos' },
        { q: '¿Recibo un diploma?', a: 'Al terminar los cursos puedes obtener un certificado de aprovechamiento. No es una titulación oficial.' },
        { q: '¿Me ayudáis a compensar?', a: 'Sí, te informamos sobre proyectos de reforestación y biodiversidad para las emisiones que no puedas reducir. Tú decides.' },
      ],
      actions: [l('Preguntar a la Asociación', P.contact)],
      sources: [original('ciudadanos-preguntas-frecuentes')],
    },
    campus: {
      title: 'Campus Huella de Carbono',
      lead: 'Formación gratuita y en línea para descubrir, medir, reducir, compensar y comunicar tu huella.',
      sections: [
        {
          heading: 'Elige tu curso',
          items: [
            { title: 'Ciudadanía activista', href: EXT.courseCitizens, link: 'Matricularme' },
            { title: 'Entidades', href: EXT.courseEntities, link: 'Ver curso para entidades' },
            { title: 'Voluntariado', href: EXT.courseVolunteers, link: 'Ver formación' },
            { title: 'EcoGestos', href: EXT.courseEcogestos, link: 'Ver curso' },
          ],
        },
        { heading: 'Certificado', text: 'El certificado de aprovechamiento lo emite la Asociación. No es una titulación oficial ni una certificación profesional o ambiental.' },
      ],
      actions: [l('Visitar el Campus', EXT.campus)],
      sources: [original('conoce-el-campus')],
    },
    entities: {
      title: 'Entidades',
      lead: 'Empresas, pymes, ONG y asociaciones: medid, reducid y registrad vuestra huella con voluntariado experto.',
      flow: entityFlow,
      actions: [request, l('Pedir una entrevista', EXT.entityBooking)],
      sections: [
        {
          heading: 'Por qué hacerlo',
          items: [
            { title: 'Ahorrar', text: 'Detectar consumos ineficientes.' },
            { title: 'Responder', text: 'Atender a clientes, proveedores y licitaciones.' },
            { title: 'Anticiparse', text: 'Prepararse para exigencias crecientes.' },
            { title: 'Implicar', text: 'Formar a la plantilla para seguir de forma autónoma.' },
          ],
        },
        {
          heading: 'Servicios',
          items: [
            { title: '¿Es obligatorio?', href: P.mandatory },
            { title: 'Medir la huella', href: P.measure },
            { title: 'Plan de reducción', href: P.reduction },
            { title: 'Registro MITECO', href: P.miteco },
            { title: 'Riesgos de no actuar', href: P.risks },
            { title: 'Curso para empresas', href: EXT.courseEntities },
          ],
        },
        { heading: 'Coste', text: 'El apoyo es gratuito para entidades sin medios para hacerlo por sí mismas. Las demás pueden apoyar los proyectos con donativos.' },
      ],
      sources: [
        l('Preguntas frecuentes', P.entitiesFaq),
        l('Casos de éxito', web('entidades-casos-de-exito-gestionando-huella-de-carbono')),
        original('cambia_tu_huella_de_carbono'),
      ],
    },
    mandatory: {
      title: '¿Es obligatorio calcular la huella?',
      lead: 'Depende del tipo, tamaño y situación jurídica de cada entidad.',
      flow: entityFlow,
      sections: [
        {
          heading: 'Tres situaciones',
          items: [
            { title: 'Obligación legal', text: 'Determinadas empresas deben calcular y publicar su huella y un plan de reducción (Ley 7/2021 y Real Decreto 214/2025). También hay obligaciones para parte del sector público.' },
            { title: 'Exigencia de mercado', text: 'Clientes, licitaciones, bancos o subvenciones pueden pedirte datos aunque la ley no te obligue.' },
            { title: 'Decisión voluntaria', text: 'Medir antes mejora la preparación y la credibilidad.' },
          ],
        },
        { heading: 'Registro y obligación no son lo mismo', text: 'Para las empresas privadas obligadas, inscribirse en el registro del MITECO es, con carácter general, voluntario. Revisa además la normativa autonómica.' },
        { heading: 'Aviso', text: 'Resumen informativo, no asesoramiento jurídico. Comprueba tu caso en la guía completa y en la normativa vigente.' },
      ],
      actions: [l('Leer la guía normativa completa', web('es-obligatorio-calcular-la-huella-de-carbono-para-mi-empresa')), request],
    },
    measure: {
      title: 'Medir la huella',
      lead: 'La huella de una organización son los gases de efecto invernadero que emite, directa o indirectamente, con su actividad. Se calcula multiplicando cada dato de actividad por su factor de emisión.',
      flow: entityFlow,
      sections: [
        {
          heading: 'Alcances',
          items: [
            { title: 'Alcance 1', text: 'Emisiones directas: combustibles, vehículos y gases refrigerantes.' },
            { title: 'Alcance 2', text: 'Electricidad consumida.' },
            { title: 'Alcance 3', text: 'Otras indirectas: viajes, compras, residuos o servicios externos.' },
          ],
        },
        {
          heading: 'Cómo empezar',
          ordered: true,
          list: [
            'Elige el año de cálculo.',
            'Define qué áreas y actividades incluyes.',
            'Reúne facturas y datos de consumo.',
            'Aplica los factores de emisión oficiales.',
          ],
        },
      ],
      actions: [request],
      sources: [l('Plan de reducción', P.reduction), l('Huella de sitios web', web('medicion-web')), original('medicion-de-co2')],
    },
    reduction: {
      title: 'Plan de reducción',
      lead: 'Convertimos el inventario de emisiones en acciones concretas, graduadas y verificables.',
      flow: entityFlow,
      sections: [
        {
          heading: 'Cinco fases',
          ordered: true,
          items: [
            { title: 'Diagnóstico', text: 'Localizar los focos principales de emisiones.' },
            { title: 'Medidas', text: 'Cruzar cada foco con un catálogo de acciones.' },
            { title: 'Hoja de ruta', text: 'Priorizar por impacto, coste y madurez.' },
            { title: 'Implantación', text: 'Objetivos, indicadores y responsables.' },
            { title: 'Seguimiento', text: 'Recalcular la huella cada año.' },
          ],
        },
      ],
      actions: [request],
      sources: [original('plan-de-reduccion')],
    },
    miteco: {
      title: 'Registro MITECO',
      lead: 'Registro oficial del Ministerio para la Transición Ecológica de huella de carbono, compensación y proyectos de absorción. Te acompañamos para preparar y presentar tu solicitud.',
      flow: entityFlow,
      actions: [request],
      sections: [
        {
          heading: 'Nuestro acompañamiento',
          ordered: true,
          items: [
            { title: 'Cálculo', text: 'Con factores de emisión y herramientas oficiales.' },
            { title: 'Plan de reducción', text: 'Objetivos a cinco años y medidas.' },
            { title: 'Solicitud', text: 'Documentos, evidencias y firma electrónica.' },
            { title: 'Seguimiento', text: 'Hasta la resolución del Ministerio y en la renovación anual.' },
          ],
        },
        { heading: 'Coste', text: 'El trámite ante el MITECO es gratuito. Nuestro apoyo también lo es para entidades sin medios para hacerlo por sí mismas; a las demás se les admiten donativos.' },
        { heading: 'Ten en cuenta', text: 'La concesión del sello corresponde solo al MITECO y se limita al año y alcance inscritos. No certifica la sostenibilidad de toda la organización ni garantiza puntos en una licitación: depende de cada pliego.' },
      ],
      sources: [
        l('Registro de huella en el MITECO', EXT.miteco),
        l('Guía paso a paso', web('guia-registro-miteco-paso-a-paso')),
        l('Descargar el kit (PDF)', EXT.mitecoGuidePdf),
        original('registro-miteco'),
      ],
    },
    risks: {
      title: 'Riesgos de no gestionar la huella',
      lead: 'El mayor riesgo es no saber qué riesgos estás acumulando.',
      flow: entityFlow,
      sections: [
        {
          heading: 'Qué puede pasar',
          items: [
            { title: 'Normativo', text: 'Improvisar cuando llega una exigencia.' },
            { title: 'Económico', text: 'No detectar ineficiencias ni oportunidades de ahorro.' },
            { title: 'Comercial', text: 'Perder clientes o concursos por no poder aportar datos.' },
          ],
        },
      ],
      actions: [request, l('Curso gratuito para entidades', EXT.courseEntities)],
      sources: [l('Ver los diez riesgos', web('riesgos-no-gestionar-huella-carbono-entidades'))],
    },
    entitiesFaq: {
      title: 'Preguntas frecuentes de entidades',
      lead: 'Lo esencial antes de solicitar el proyecto.',
      flow: entityFlow,
      faq: [
        { q: '¿Qué servicios hay?', a: 'Apoyo para medir, reducir y compensar la huella, registrarla en el MITECO y comunicar el compromiso.' },
        { q: '¿Es gratuito?', a: 'El apoyo es gratuito para entidades sin medios para hacerlo por sí mismas. A las demás se les admiten donativos.' },
        { q: '¿Hay formación para la plantilla?', a: 'Sí, el servicio incluye formación y hay un curso específico en el Campus.', href: EXT.courseEntities, link: 'Ver curso' },
        { q: '¿Ayudáis con el plan de reducción?', a: 'Sí: metas, acciones y seguimiento.', href: P.reduction, link: 'Ver el plan' },
        { q: '¿Cómo lo solicito?', a: 'Con el formulario de solicitud, una entrevista, por teléfono o por correo.', href: EXT.entityRequest, link: 'Solicitar proyecto' },
      ],
      actions: [request, l('Otras consultas', P.contact)],
      sources: [original('entidades-preguntas-frecuentes')],
    },
    volunteers: {
      title: 'Voluntariado',
      lead: 'Fórmate gratis y en línea, con un mentor, y ayuda a personas y entidades a reducir su huella.',
      flow: volunteerFlow(0),
      actions: [l('Ver el itinerario', P.itinerary), booking],
      sections: [
        {
          heading: 'Qué te llevas',
          items: [
            { title: 'Formación', text: 'Por niveles, a tu ritmo.' },
            { title: 'Mentoría', text: 'Acompañamiento en cada etapa.' },
            { title: 'Práctica', text: 'Proyectos reales con entidades.' },
            { title: 'Reconocimiento', text: 'Tarjetas digitales y certificados de horas y proyectos.' },
          ],
        },
      ],
      sources: [
        l('Áreas donde colaborar', P.areas),
        l('Preguntas frecuentes', P.volunteersFaq),
        l('Historias de impacto', web('voluntarios-historias-de-impacto')),
        l('Ofertas en Hacesfalta', EXT.hacesfalta),
        original('voluntarios-asociacion-huella-de-carbono'),
      ],
    },
    itinerary: {
      title: 'Itinerario formativo',
      lead: 'De calcular tu huella a liderar proyectos con entidades. 100 % en línea y gratuito.',
      flow: volunteerFlow(1),
      sections: [
        {
          heading: 'Niveles',
          items: [
            { title: '0 · Huella personal', text: 'Curso base obligatorio, tutorías y plan personal.' },
            { title: '1 · Embajador', text: 'Difusión, EcoGestos y dinámicas de grupo.' },
            { title: '2 · Colaborador', text: 'Tres cursos, tutorías y prácticas para acompañar a una entidad.' },
            { title: '3 · Miembro', text: 'Formación según tu área y proyectos propios.' },
          ],
        },
        { heading: 'Siguiente paso', text: 'Reserva una entrevista de bienvenida para iniciar tu alta. También puedes rellenar el cuestionario de nuevo voluntariado.' },
      ],
      actions: [booking, l('Cuestionario de voluntariado', EXT.volunteerForm)],
      sources: [l('Empezar el curso base', EXT.courseCitizens), original('itinerario-formativo-de-los-voluntarios')],
    },
    areas: {
      title: 'Áreas donde colaborar',
      lead: 'Elige según tus intereses y el tiempo que tengas.',
      flow: volunteerFlow(0),
      sections: [
        {
          heading: 'Áreas',
          items: [
            { title: 'Formación interna y Campus' },
            { title: 'Proyectos internos e impacto comunitario' },
            { title: 'Proyectos de huella con entidades' },
            { title: 'Gestión de voluntariado' },
            { title: 'Comunicación y relato del impacto' },
            { title: 'Secretaría general' },
          ],
        },
        {
          heading: 'Capítulos',
          items: [
            { title: 'Sectoriales', text: 'Soluciones para sectores como turismo o energía.', href: web('capitulos-sectoriales') },
            { title: 'Territoriales', text: 'Apoyo local a ciudadanía y entidades.', href: web('capitulos-territoriales') },
          ],
        },
      ],
      actions: [booking],
      sources: [l('Roles y mentores', web('roles-y-mentores')), original('guia-de-areas-de-la-asociacion-donde-colaborar')],
    },
    volunteersFaq: {
      title: 'Preguntas frecuentes de voluntariado',
      lead: 'Antes de reservar tu entrevista.',
      flow: volunteerFlow(0),
      faq: [
        { q: '¿Necesito experiencia?', a: 'No para los niveles iniciales. Los roles avanzados requieren niveles previos o experiencia profesional.' },
        { q: '¿Tiene coste?', a: 'No. La formación es gratuita y se pide compromiso de voluntariado.' },
        { q: '¿Cómo empiezo?', a: 'Con el curso de huella personal o reservando una entrevista de 30 minutos.', href: EXT.volunteerBooking, link: 'Reservar entrevista' },
        { q: '¿Hay reconocimiento?', a: 'Tarjetas de identificación digital por rol y certificados de horas y proyectos firmados por la Asociación.' },
        { q: '¿Aplico lo aprendido?', a: 'Sí, con prácticas y proyectos reales.' },
      ],
      actions: [booking],
      sources: [original('voluntarios-preguntas-frecuentes')],
    },
    faq: {
      title: 'Preguntas frecuentes',
      lead: 'Elige tu perfil.',
      sections: [
        {
          heading: 'Perfiles',
          items: [
            { title: 'Ciudadanía', href: P.citizensFaq },
            { title: 'Entidades', href: P.entitiesFaq },
            { title: 'Voluntariado', href: P.volunteersFaq },
          ],
        },
      ],
      actions: [l('No encuentro mi respuesta', P.contact)],
    },
    contact: {
      title: 'Contacto',
      lead: 'Cuéntanos quién eres y qué necesitas. Si representas a una entidad, indica su tipo y tus prioridades.',
      contact: true,
      actions: [l('Formulario de contacto', EXT.contactForm)],
      sections: [
        {
          heading: 'Entrevistas de bienvenida',
          items: [
            { title: 'Entidades', href: EXT.entityBooking, link: 'Elegir día y hora' },
            { title: 'Voluntariado', href: EXT.volunteerBooking, link: 'Elegir día y hora' },
          ],
        },
      ],
      sources: [original('contacto-para-servicios-gratuitos-de-huella-de-carbono')],
    },
  },
};
