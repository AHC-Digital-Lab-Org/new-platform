import { EXT, web } from '../links.js';
import { PATHS as P } from '../paths.js';

const l = (label, href) => ({ label, href });

const request = l('Sol·licita el projecte gratuït (en castellà)', EXT.entityRequest);
const booking = l('Reserva una entrevista de 30 minuts', EXT.volunteerBooking);
const entityFlow = {
  label: 'Passos per a entitats',
  current: 0,
  steps: [l('Informa’t', P.entities), l('Sol·licita el projecte', EXT.entityRequest)],
};
const volunteerFlow = (current) => ({
  label: 'Passos per al voluntariat',
  current,
  steps: [l('Coneix', P.volunteers), l('Itinerari', P.itinerary), l('Cita', EXT.volunteerBooking)],
});
const original = (path) => l('Pàgina original completa', web(path));

export const ca = {
  ui: {
    newTab: 's’obre en una altra pestanya',
    sources: 'Per saber-ne més',
    contactHeading: 'Canals directes',
  },
  next: {
    calculator: {
      title: 'Pas següent: reduir',
      text: 'Tria EcoGestos per convertir el resultat en accions.',
      cta: l('Tria EcoGestos', '/ecogestos'),
    },
    ecogestos: {
      title: 'Desa el teu pla',
      text: 'Crea un compte gratuït per conservar els teus EcoGestos.',
      cta: l('Crea un compte', '/register'),
    },
  },
  pages: {
    association: {
      title: 'L’Associació',
      lead: 'ONG sense ànim de lucre contra el canvi climàtic. Ajudem gratis a mesurar i reduir la petjada de carboni amb voluntariat, formació i eines digitals.',
      sections: [
        { heading: 'Missió', text: 'Ser el referent digital en la gestió de la petjada de carboni, connectant voluntariat i empreses amb formació, recursos en línia i assessorament remot.' },
        { heading: 'Visió', text: 'Una comunitat global de voluntariat virtual que col·labora amb organitzacions per aconseguir reduccions d’emissions significatives i mesurables.' },
        {
          heading: 'Què fem',
          items: [
            { title: 'Mesurar', text: 'Informe amb les emissions de la teva activitat.', href: P.measure },
            { title: 'Reduir', text: 'Objectius, accions i seguiment.', href: P.reduction },
            { title: 'Compensar', text: 'Opcions per a les emissions residuals, valorades a part i amb transparència.' },
            { title: 'Registrar', text: 'Suport per inscriure la petjada al MITECO.', href: P.miteco },
          ],
        },
        {
          heading: 'Coneix-nos',
          items: [
            { title: 'Equip i política', href: P.team },
            { title: 'Partners', href: P.partners },
            { title: 'Pacte Europeu pel Clima', href: P.pact },
            { title: 'Contacte', href: P.contact },
          ],
        },
      ],
      sources: [original('ca/lassociacio')],
    },
    team: {
      title: 'Equip i política',
      lead: 'Una entitat 100 % digital, sense ànim de lucre, per protegir el medi ambient ajudant a mesurar, reduir i compensar la petjada de carboni.',
      sections: [
        {
          heading: 'Activitats',
          list: [
            'Formació sobre canvi climàtic.',
            'Càlcul de la petjada i plans de reducció.',
            'Suport per obtenir registres i certificats, com el del MITECO.',
            'Suport a la compensació mitjançant plantació d’arbres.',
            'Participació en fòrums i desenvolupament de tecnologia ambiental.',
          ],
        },
        {
          heading: 'Equip principal',
          items: [
            { title: 'Ramiro González', text: 'President i portaveu' },
            { title: 'Daniel Vázquez', text: 'Secretari · mesurament i compensació' },
            { title: 'Gabriel Sas', text: 'Tresoreria i assessorament legal' },
            { title: 'David Carmont', text: 'Vocal · estratègia' },
            { title: 'Carlota Vázquez', text: 'Vocal · TI, art i formació' },
            { title: 'Cova González', text: 'Vocal · persones' },
          ],
        },
      ],
      sources: [l('Estatuts, finalitats i política completa', web('ca/equip-i-politica'))],
    },
    partners: {
      title: 'Partners',
      lead: 'Entitats locals i internacionals ens ajuden amb mètodes i eines digitals.',
      sections: [
        {
          heading: 'Algunes col·laboracions',
          list: ['GHG Protocol', 'MyCO2', 'Green Project Management (GPM)', 'EMCC Spain', 'Solar Impulse Foundation', 'Sustainable AI Coalition'],
        },
      ],
      actions: [l('Veure tots els partners i logotips', web('ca/partners-de-lassociacio'))],
    },
    pact: {
      title: 'Pacte Europeu pel Clima',
      lead: 'L’Associació forma part de la comunitat de l’European Climate Pact com a Partner des del 2026.',
      sections: [
        {
          heading: 'Les nostres línies de treball',
          items: [
            { title: 'Comprendre', text: 'Què és la petjada, els seus abastos i quines dades calen.' },
            { title: 'Mesurar', text: 'Estimar emissions i construir una primera línia base.' },
            { title: 'Reduir', text: 'Plans realistes i progressius.' },
          ],
        },
        { heading: 'Abast de la participació', text: 'No suposa cap aval jurídic o tècnic de la Comissió Europea sobre els nostres continguts o serveis.' },
      ],
      actions: [l('Veure la nostra fitxa al Pacte', EXT.climatePact), l('Col·labora amb l’Associació', P.contact)],
      sources: [original('ca/associacio-petjada-de-carboni-partner-de-leuropean-climate-pact')],
    },
    citizens: {
      title: 'Ciutadania',
      lead: 'La teva petjada personal suma les emissions del dia a dia: transport, menjar, energia a casa i lleure. Mesura-la i redueix-la gratis.',
      actions: [l('Calcula la meva petjada', '/calculadora')],
      sections: [
        {
          heading: 'El teu recorregut',
          ordered: true,
          items: [
            { title: 'Mesura', text: 'Calcula la petjada per categories.', href: '/calculadora', link: 'Obre la calculadora' },
            { title: 'Actua', text: 'Tria EcoGestos adaptats a la teva vida.', href: '/ecogestos', link: 'Veure EcoGestos' },
            { title: 'Desa', text: 'Crea un compte i segueix el teu pla.', href: '/register', link: 'Crea un compte' },
          ],
        },
        {
          heading: 'Aprèn i amplia',
          items: [
            { title: 'Curs per a la ciutadania', text: 'Formació gratuïta al Campus.', href: EXT.courseCitizens, link: 'Matricula’t' },
            { title: 'Turisme sostenible', text: 'Kit per calcular la petjada d’un viatge.', href: EXT.tourismKit, link: 'Obre el kit (en castellà)' },
            { title: 'Petjada digital', text: 'Guia i calculadora de la teva vida digital.', href: EXT.digitalGuide, link: 'Obre la guia (en castellà)' },
            { title: 'AWorld · ActNow', text: 'Accions individuals de la campanya de les Nacions Unides.', href: EXT.aworld, link: 'Coneix la plataforma (en castellà)' },
          ],
        },
      ],
      sources: [l('Preguntes freqüents', P.citizensFaq), original('ca/ciutadans-i-empremta-de-carboni')],
    },
    citizensFaq: {
      title: 'Preguntes freqüents de la ciutadania',
      lead: 'L’essencial per començar.',
      faq: [
        { q: 'Què ofereix l’Associació?', a: 'Ajuda gratuïta per mesurar, reduir i compensar la petjada, amb eines, formació en línia i suport.' },
        { q: 'Com calculo la meva petjada?', a: 'Amb la calculadora: repassa habitatge, transport, vols i consum.', href: '/calculadora', link: 'Obre la calculadora' },
        { q: 'La formació és gratuïta?', a: 'Sí, tots els cursos del Campus són gratuïts.', href: EXT.campus, link: 'Ves al Campus' },
        { q: 'Què és un EcoGesto?', a: 'Una acció concreta, voluntària i quotidiana que redueix el teu impacte.', href: '/ecogestos', link: 'Veure EcoGestos' },
        { q: 'Rebo un diploma?', a: 'En acabar els cursos pots obtenir un certificat d’aprofitament. No és una titulació oficial.' },
        { q: 'M’ajudeu a compensar?', a: 'Sí, t’informem sobre projectes de reforestació i biodiversitat per a les emissions que no puguis reduir. Tu decideixes.' },
      ],
      actions: [l('Pregunta a l’Associació', P.contact)],
      sources: [original('ca/ciutadans-preguntes-frequents')],
    },
    campus: {
      title: 'Campus Huella de Carbono',
      lead: 'Formació gratuïta i en línia per descobrir, mesurar, reduir, compensar i comunicar la teva petjada.',
      sections: [
        {
          heading: 'Tria el teu curs',
          items: [
            { title: 'Ciutadania activista', href: EXT.courseCitizens, link: 'Matricula’t' },
            { title: 'Entitats', href: EXT.courseEntities, link: 'Veure el curs per a entitats' },
            { title: 'Voluntariat', href: EXT.courseVolunteers, link: 'Veure la formació' },
            { title: 'EcoGestos', href: EXT.courseEcogestos, link: 'Veure el curs' },
          ],
        },
        { heading: 'Certificat', text: 'El certificat d’aprofitament l’emet l’Associació. No és una titulació oficial ni una certificació professional o ambiental.' },
      ],
      actions: [l('Visita el Campus', EXT.campus)],
      sources: [original('ca/coneix-el-campus')],
    },
    entities: {
      title: 'Entitats',
      lead: 'Empreses, pimes, ONG i associacions: mesureu, reduïu i registreu la vostra petjada amb voluntariat expert.',
      flow: entityFlow,
      actions: [request, l('Demana una entrevista', EXT.entityBooking)],
      sections: [
        {
          heading: 'Per què fer-ho',
          items: [
            { title: 'Estalviar', text: 'Detectar consums ineficients.' },
            { title: 'Respondre', text: 'Atendre clients, proveïdors i licitacions.' },
            { title: 'Anticipar-se', text: 'Preparar-se per a exigències creixents.' },
            { title: 'Implicar', text: 'Formar la plantilla per continuar de manera autònoma.' },
          ],
        },
        {
          heading: 'Serveis',
          items: [
            { title: 'És obligatori?', href: P.mandatory },
            { title: 'Mesurar la petjada', href: P.measure },
            { title: 'Pla de reducció', href: P.reduction },
            { title: 'Registre MITECO', href: P.miteco },
            { title: 'Riscos de no actuar', href: P.risks },
            { title: 'Curs per a empreses', href: EXT.courseEntities },
          ],
        },
        { heading: 'Cost', text: 'El suport és gratuït per a entitats sense mitjans per fer-ho soles. La resta pot donar suport als projectes amb donatius.' },
      ],
      sources: [
        l('Preguntes freqüents', P.entitiesFaq),
        l('Casos d’èxit', web('ca/entitats-casos-dexit')),
        original('ca/canvia-la-teva-petjada-de-carboni'),
      ],
    },
    mandatory: {
      title: 'És obligatori calcular la petjada?',
      lead: 'Depèn del tipus, la mida i la situació jurídica de cada entitat.',
      flow: entityFlow,
      sections: [
        {
          heading: 'Tres situacions',
          items: [
            { title: 'Obligació legal', text: 'Determinades empreses han de calcular i publicar la seva petjada i un pla de reducció (Llei 7/2021 i Reial decret 214/2025). També hi ha obligacions per a part del sector públic.' },
            { title: 'Exigència del mercat', text: 'Clients, licitacions, bancs o subvencions et poden demanar dades encara que la llei no t’hi obligui.' },
            { title: 'Decisió voluntària', text: 'Mesurar abans millora la preparació i la credibilitat.' },
          ],
        },
        { heading: 'Registre i obligació no són el mateix', text: 'Per a les empreses privades obligades, inscriure’s al registre del MITECO és, amb caràcter general, voluntari. Revisa també la normativa autonòmica.' },
        { heading: 'Avís', text: 'Resum informatiu, no és assessorament jurídic. Comprova el teu cas a la guia completa i a la normativa vigent.' },
      ],
      actions: [l('Llegeix la guia normativa completa (en castellà)', web('es-obligatorio-calcular-la-huella-de-carbono-para-mi-empresa')), request],
    },
    measure: {
      title: 'Mesurar la petjada',
      lead: 'La petjada d’una organització són els gasos amb efecte d’hivernacle que emet, directament o indirectament, amb la seva activitat. Es calcula multiplicant cada dada d’activitat pel seu factor d’emissió.',
      flow: entityFlow,
      sections: [
        {
          heading: 'Abastos',
          items: [
            { title: 'Abast 1', text: 'Emissions directes: combustibles, vehicles i gasos refrigerants.' },
            { title: 'Abast 2', text: 'Electricitat consumida.' },
            { title: 'Abast 3', text: 'Altres d’indirectes: viatges, compres, residus o serveis externs.' },
          ],
        },
        {
          heading: 'Com començar',
          ordered: true,
          list: ['Tria l’any de càlcul.', 'Defineix quines àrees i activitats inclous.', 'Reuneix factures i dades de consum.', 'Aplica els factors d’emissió oficials.'],
        },
      ],
      actions: [request],
      sources: [l('Pla de reducció', P.reduction), l('Petjada de llocs web', web('ca/mesurament-web')), original('ca/mesura-de-co2')],
    },
    reduction: {
      title: 'Pla de reducció',
      lead: 'Convertim l’inventari d’emissions en accions concretes, graduades i verificables.',
      flow: entityFlow,
      sections: [
        {
          heading: 'Cinc fases',
          ordered: true,
          items: [
            { title: 'Diagnòstic', text: 'Localitzar els principals focus d’emissions.' },
            { title: 'Mesures', text: 'Creuar cada focus amb un catàleg d’accions.' },
            { title: 'Full de ruta', text: 'Prioritzar per impacte, cost i maduresa.' },
            { title: 'Implantació', text: 'Objectius, indicadors i responsables.' },
            { title: 'Seguiment', text: 'Recalcular la petjada cada any.' },
          ],
        },
      ],
      actions: [request],
      sources: [original('ca/pla-de-reduccio')],
    },
    miteco: {
      title: 'Registre MITECO',
      lead: 'Registre oficial del Ministeri per a la Transició Ecològica de petjada de carboni, compensació i projectes d’absorció. T’acompanyem per preparar i presentar la sol·licitud.',
      flow: entityFlow,
      actions: [request],
      sections: [
        {
          heading: 'El nostre acompanyament',
          ordered: true,
          items: [
            { title: 'Càlcul', text: 'Amb factors d’emissió i eines oficials.' },
            { title: 'Pla de reducció', text: 'Objectius a cinc anys i mesures.' },
            { title: 'Sol·licitud', text: 'Documents, evidències i signatura electrònica.' },
            { title: 'Seguiment', text: 'Fins a la resolució del Ministeri i en la renovació anual.' },
          ],
        },
        { heading: 'Cost', text: 'El tràmit davant el MITECO és gratuït. El nostre suport també ho és per a entitats sense mitjans per fer-ho soles; la resta pot fer donatius.' },
        { heading: 'Tingues present', text: 'La concessió del segell correspon només al MITECO i es limita a l’any i l’abast inscrits. No certifica la sostenibilitat de tota l’organització ni garanteix punts en una licitació: depèn de cada plec.' },
      ],
      sources: [
        l('Registre de petjada al MITECO (en castellà)', EXT.miteco),
        l('Guia pas a pas', web('ca/registre-miteco-pas-a-pas-2026-guia-i-ajuda-gratuita')),
        l('Descarrega el kit (PDF, en castellà)', EXT.mitecoGuidePdf),
        original('ca/registre-miteco'),
      ],
    },
    risks: {
      title: 'Riscos de no gestionar la petjada',
      lead: 'El risc més gran és no saber quins riscos estàs acumulant.',
      flow: entityFlow,
      sections: [
        {
          heading: 'Què pot passar',
          items: [
            { title: 'Normatiu', text: 'Improvisar quan arriba una exigència.' },
            { title: 'Econòmic', text: 'No detectar ineficiències ni oportunitats d’estalvi.' },
            { title: 'Comercial', text: 'Perdre clients o concursos per no poder aportar dades.' },
          ],
        },
      ],
      actions: [request, l('Curs gratuït per a entitats', EXT.courseEntities)],
      sources: [l('Veure els deu riscos', web('ca/riscos-de-no-gestionar-lempremta-de-carboni-a-empreses-i-entitats'))],
    },
    entitiesFaq: {
      title: 'Preguntes freqüents d’entitats',
      lead: 'L’essencial abans de sol·licitar el projecte.',
      flow: entityFlow,
      faq: [
        { q: 'Quins serveis hi ha?', a: 'Suport per mesurar, reduir i compensar la petjada, registrar-la al MITECO i comunicar el compromís.' },
        { q: 'És gratuït?', a: 'El suport és gratuït per a entitats sense mitjans per fer-ho soles. La resta pot fer donatius.' },
        { q: 'Hi ha formació per a la plantilla?', a: 'Sí, el servei inclou formació i hi ha un curs específic al Campus.', href: EXT.courseEntities, link: 'Veure el curs' },
        { q: 'Ajudeu amb el pla de reducció?', a: 'Sí: fites, accions i seguiment.', href: P.reduction, link: 'Veure el pla' },
        { q: 'Com el sol·licito?', a: 'Amb el formulari de sol·licitud, una entrevista, per telèfon o per correu.', href: EXT.entityRequest, link: 'Sol·licita el projecte' },
      ],
      actions: [request, l('Altres consultes', P.contact)],
      sources: [original('ca/entitats-preguntes-frequents')],
    },
    volunteers: {
      title: 'Voluntariat',
      lead: 'Forma’t gratis i en línia, amb un mentor, i ajuda persones i entitats a reduir la seva petjada.',
      flow: volunteerFlow(0),
      actions: [l('Veure l’itinerari', P.itinerary), booking],
      sections: [
        {
          heading: 'Què t’emportes',
          items: [
            { title: 'Formació', text: 'Per nivells, al teu ritme.' },
            { title: 'Mentoria', text: 'Acompanyament a cada etapa.' },
            { title: 'Pràctica', text: 'Projectes reals amb entitats.' },
            { title: 'Reconeixement', text: 'Targetes digitals i certificats d’hores i projectes.' },
          ],
        },
      ],
      sources: [
        l('Àrees on col·laborar', P.areas),
        l('Preguntes freqüents', P.volunteersFaq),
        l('Històries d’impacte', web('ca/voluntaris-histories-dimpacte')),
        l('Ofertes a Hacesfalta (en castellà)', EXT.hacesfalta),
        original('ca/voluntaris-associacio-petjada-de-carboni'),
      ],
    },
    itinerary: {
      title: 'Itinerari formatiu',
      lead: 'De calcular la teva petjada a liderar projectes amb entitats. 100 % en línia i gratuït.',
      flow: volunteerFlow(1),
      sections: [
        {
          heading: 'Nivells',
          items: [
            { title: '0 · Petjada personal', text: 'Curs base obligatori, tutories i pla personal.' },
            { title: '1 · Ambaixador', text: 'Difusió, EcoGestos i dinàmiques de grup.' },
            { title: '2 · Col·laborador', text: 'Tres cursos, tutories i pràctiques per acompanyar una entitat.' },
            { title: '3 · Membre', text: 'Formació segons l’àrea i projectes propis.' },
          ],
        },
        { heading: 'Pas següent', text: 'Reserva una entrevista de benvinguda per iniciar l’alta. També pots omplir el qüestionari de nou voluntariat.' },
      ],
      actions: [booking, l('Qüestionari de voluntariat (en castellà)', EXT.volunteerForm)],
      sources: [l('Comença el curs base', EXT.courseCitizens), original('ca/itinerari-formatiu-dels-voluntaris')],
    },
    areas: {
      title: 'Àrees on col·laborar',
      lead: 'Tria segons els teus interessos i el temps que tinguis.',
      flow: volunteerFlow(0),
      sections: [
        {
          heading: 'Àrees',
          items: [
            { title: 'Formació interna i Campus' },
            { title: 'Projectes interns i impacte comunitari' },
            { title: 'Projectes de petjada amb entitats' },
            { title: 'Gestió del voluntariat' },
            { title: 'Comunicació i relat de l’impacte' },
            { title: 'Secretaria general' },
          ],
        },
        {
          heading: 'Capítols',
          items: [
            { title: 'Sectorials', text: 'Solucions per a sectors com el turisme o l’energia.', href: web('ca/capitols-tecnics') },
            { title: 'Territorials', text: 'Suport local a la ciutadania i les entitats.', href: web('capitulos-territoriales') },
          ],
        },
      ],
      actions: [booking],
      sources: [l('Rols i mentors', web('ca/rols-i-mentors')), original('ca/guia-darees-de-lassociacio-on-collaborar')],
    },
    volunteersFaq: {
      title: 'Preguntes freqüents de voluntariat',
      lead: 'Abans de reservar l’entrevista.',
      flow: volunteerFlow(0),
      faq: [
        { q: 'Necessito experiència?', a: 'No per als nivells inicials. Els rols avançats demanen nivells previs o experiència professional.' },
        { q: 'Té cost?', a: 'No. La formació és gratuïta i es demana compromís de voluntariat.' },
        { q: 'Com començo?', a: 'Amb el curs de petjada personal o reservant una entrevista de 30 minuts.', href: EXT.volunteerBooking, link: 'Reserva una entrevista' },
        { q: 'Hi ha reconeixement?', a: 'Targetes d’identificació digital per rol i certificats d’hores i projectes signats per l’Associació.' },
        { q: 'Aplico el que aprenc?', a: 'Sí, amb pràctiques i projectes reals.' },
      ],
      actions: [booking],
      sources: [original('ca/voluntaris-preguntes-frequents')],
    },
    faq: {
      title: 'Preguntes freqüents',
      lead: 'Tria el teu perfil.',
      sections: [
        {
          heading: 'Perfils',
          items: [
            { title: 'Ciutadania', href: P.citizensFaq },
            { title: 'Entitats', href: P.entitiesFaq },
            { title: 'Voluntariat', href: P.volunteersFaq },
          ],
        },
      ],
      actions: [l('No trobo la resposta', P.contact)],
    },
    contact: {
      title: 'Contacte',
      lead: 'Explica’ns qui ets i què necessites. Si representes una entitat, indica’n el tipus i les prioritats.',
      contact: true,
      actions: [l('Formulari de contacte (en castellà)', EXT.contactForm)],
      sections: [
        {
          heading: 'Entrevistes de benvinguda',
          items: [
            { title: 'Entitats', href: EXT.entityBooking, link: 'Tria dia i hora' },
            { title: 'Voluntariat', href: EXT.volunteerBooking, link: 'Tria dia i hora' },
          ],
        },
      ],
      sources: [original('ca/contacta-per-obtenir-serveis-gratuits')],
    },
  },
};
