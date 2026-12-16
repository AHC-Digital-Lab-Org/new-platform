import { EXT, web } from '../links.js';
import { PATHS as P } from '../paths.js';

const l = (label, href) => ({ label, href });

const request = l('Request a free project (in Spanish)', EXT.entityRequest);
const booking = l('Book a 30-minute interview', EXT.volunteerBooking);
const entityFlow = {
  label: 'Steps for organisations',
  current: 0,
  steps: [l('Learn', P.entities), l('Request the project', EXT.entityRequest)],
};
const volunteerFlow = (current) => ({
  label: 'Steps for volunteers',
  current,
  steps: [l('Discover', P.volunteers), l('Itinerary', P.itinerary), l('Appointment', EXT.volunteerBooking)],
});
const original = (path) => l('Full original page', web(path));

export const en = {
  ui: {
    newTab: 'opens in a new tab',
    sources: 'Find out more',
    contactHeading: 'Direct channels',
  },
  next: {
    calculator: {
      title: 'Next step: reduce',
      text: 'Choose EcoGestos to turn your result into action.',
      cta: l('Choose EcoGestos', '/ecogestos'),
    },
    ecogestos: {
      title: 'Save your plan',
      text: 'Create a free account to keep your EcoGestos.',
      cta: l('Create account', '/register'),
    },
  },
  pages: {
    association: {
      title: 'The Association',
      lead: 'A non-profit NGO tackling climate change. We help you measure and reduce your carbon footprint for free with volunteers, training and digital tools.',
      sections: [
        { heading: 'Mission', text: 'To be the digital benchmark in carbon footprint management, connecting volunteers and companies through training, online resources and remote advice.' },
        { heading: 'Vision', text: 'A global community of virtual volunteers working with organisations to achieve significant, measurable emission reductions.' },
        {
          heading: 'What we do',
          items: [
            { title: 'Measure', text: 'A report on the emissions of your activity.', href: P.measure },
            { title: 'Reduce', text: 'Targets, actions and follow-up.', href: P.reduction },
            { title: 'Offset', text: 'Options for residual emissions, assessed separately and transparently.' },
            { title: 'Register', text: 'Support to register your footprint with MITECO.', href: P.miteco },
          ],
        },
        {
          heading: 'Get to know us',
          items: [
            { title: 'Team and policy', href: P.team },
            { title: 'Partners', href: P.partners },
            { title: 'European Climate Pact', href: P.pact },
            { title: 'Contact', href: P.contact },
          ],
        },
      ],
      sources: [original('en/the-association')],
    },
    team: {
      title: 'Team and policy',
      lead: 'A 100% digital, non-profit organisation protecting the environment by helping to measure, reduce and offset carbon footprints.',
      sections: [
        {
          heading: 'Activities',
          list: [
            'Climate change training.',
            'Footprint calculation and reduction plans.',
            'Support to obtain registrations and certificates, such as MITECO.',
            'Support for offsetting through tree planting.',
            'Participation in forums and development of environmental technology.',
          ],
        },
        {
          heading: 'Core team',
          items: [
            { title: 'Ramiro González', text: 'President and speaker' },
            { title: 'Daniel Vázquez', text: 'Secretary · measurement and offsetting' },
            { title: 'Gabriel Sas', text: 'Treasury and legal counsel' },
            { title: 'David Carmont', text: 'Board member · strategy' },
            { title: 'Carlota Vázquez', text: 'Board member · IT, arts and training' },
            { title: 'Cova González', text: 'Board member · people' },
          ],
        },
      ],
      sources: [l('Statutes, aims and full policy', web('en/team-and-politics'))],
    },
    partners: {
      title: 'Partners',
      lead: 'Local and international organisations help us with methods and digital tools.',
      sections: [
        {
          heading: 'Some collaborations',
          list: ['GHG Protocol', 'MyCO2', 'Green Project Management (GPM)', 'EMCC Spain', 'Solar Impulse Foundation', 'Sustainable AI Coalition'],
        },
      ],
      actions: [l('See all partners and logos', web('en/partners-of-the-association'))],
    },
    pact: {
      title: 'European Climate Pact',
      lead: 'The Association has been part of the European Climate Pact community as a Partner since 2026.',
      sections: [
        {
          heading: 'Our lines of work',
          items: [
            { title: 'Understand', text: 'What a footprint is, its scopes and the data needed.' },
            { title: 'Measure', text: 'Estimate emissions and build a first baseline.' },
            { title: 'Reduce', text: 'Realistic, progressive plans.' },
          ],
        },
        { heading: 'What it means', text: 'It is not a legal or technical endorsement by the European Commission of our content or services.' },
      ],
      actions: [l('See our Pact profile', EXT.climatePact), l('Work with the Association', P.contact)],
      sources: [original('en/carbon-footprint-association-partner-of-the-european-climate-pact')],
    },
    citizens: {
      title: 'Citizens',
      lead: 'Your personal footprint adds up the emissions of daily life: transport, food, home energy and leisure. Measure it and reduce it for free.',
      actions: [l('Calculate my footprint', '/calculadora')],
      sections: [
        {
          heading: 'Your journey',
          ordered: true,
          items: [
            { title: 'Measure', text: 'Calculate your footprint by category.', href: '/calculadora', link: 'Open the calculator' },
            { title: 'Act', text: 'Choose EcoGestos that fit your life.', href: '/ecogestos', link: 'See EcoGestos' },
            { title: 'Save', text: 'Create your account and follow your plan.', href: '/register', link: 'Create account' },
          ],
        },
        {
          heading: 'Learn more',
          items: [
            { title: 'Course for citizens', text: 'Free training on the Campus.', href: EXT.courseCitizens, link: 'Enrol' },
            { title: 'Sustainable tourism', text: 'A kit to calculate the footprint of a trip.', href: EXT.tourismKit, link: 'Open the kit (in Spanish)' },
            { title: 'Digital footprint', text: 'Guide and calculator for your digital life.', href: EXT.digitalGuide, link: 'Open the guide (in Spanish)' },
            { title: 'AWorld · ActNow', text: 'Individual actions from the United Nations campaign.', href: EXT.aworld, link: 'About the platform (in Spanish)' },
          ],
        },
      ],
      sources: [l('Frequently asked questions', P.citizensFaq), original('en/citizens-and-carbon-footprint')],
    },
    citizensFaq: {
      title: 'Citizens FAQ',
      lead: 'What you need to get started.',
      faq: [
        { q: 'What does the Association offer?', a: 'Free help to measure, reduce and offset your footprint, with tools, online training and support.' },
        { q: 'How do I calculate my footprint?', a: 'With the calculator: home, transport, flights and consumption.', href: '/calculadora', link: 'Open the calculator' },
        { q: 'Is the training free?', a: 'Yes, all Campus courses are free.', href: EXT.campus, link: 'Go to the Campus' },
        { q: 'What is an EcoGesto?', a: 'A concrete, voluntary, everyday action that lowers your impact.', href: '/ecogestos', link: 'See EcoGestos' },
        { q: 'Do I get a diploma?', a: 'When you finish a course you can get a certificate of achievement. It is not an official qualification.' },
        { q: 'Can you help me offset?', a: 'Yes, we tell you about reforestation and biodiversity projects for the emissions you cannot reduce. You decide.' },
      ],
      actions: [l('Ask the Association', P.contact)],
      sources: [original('en/citizens-frequently-asked-questions')],
    },
    campus: {
      title: 'Carbon Footprint Campus',
      lead: 'Free online training to discover, measure, reduce, offset and communicate your footprint.',
      sections: [
        {
          heading: 'Choose your course',
          items: [
            { title: 'Citizen activists', href: EXT.courseCitizens, link: 'Enrol' },
            { title: 'Organisations', href: EXT.courseEntities, link: 'See the course for organisations' },
            { title: 'Volunteers', href: EXT.courseVolunteers, link: 'See the training' },
            { title: 'EcoGestos', href: EXT.courseEcogestos, link: 'See the course' },
          ],
        },
        { heading: 'Certificate', text: 'The certificate of achievement is issued by the Association. It is not an official, professional or environmental certification.' },
      ],
      actions: [l('Visit the Campus', EXT.campus)],
      sources: [original('en/meet-the-campus')],
    },
    entities: {
      title: 'Organisations',
      lead: 'Companies, SMEs, NGOs and associations: measure, reduce and register your footprint with expert volunteers.',
      flow: entityFlow,
      actions: [request, l('Ask for an interview', EXT.entityBooking)],
      sections: [
        {
          heading: 'Why do it',
          items: [
            { title: 'Save', text: 'Spot inefficient consumption.' },
            { title: 'Respond', text: 'Answer customers, suppliers and tenders.' },
            { title: 'Get ahead', text: 'Prepare for growing requirements.' },
            { title: 'Involve', text: 'Train staff so you can carry on independently.' },
          ],
        },
        {
          heading: 'Services',
          items: [
            { title: 'Is it mandatory?', href: P.mandatory },
            { title: 'Measure your footprint', href: P.measure },
            { title: 'Reduction plan', href: P.reduction },
            { title: 'MITECO registry', href: P.miteco },
            { title: 'Risks of not acting', href: P.risks },
            { title: 'Course for companies', href: EXT.courseEntities },
          ],
        },
        { heading: 'Cost', text: 'Support is free for organisations without the means to do it themselves. Others can support the projects with donations.' },
      ],
      sources: [
        l('Frequently asked questions', P.entitiesFaq),
        l('Success stories', web('en/entities-success-stories')),
        original('en/change-your-carbon-footprint'),
      ],
    },
    mandatory: {
      title: 'Is it mandatory to calculate your footprint?',
      lead: 'It depends on each organisation’s type, size and legal status.',
      flow: entityFlow,
      sections: [
        {
          heading: 'Three situations',
          items: [
            { title: 'Legal obligation', text: 'Certain companies must calculate and publish their footprint and a reduction plan (Spanish Law 7/2021 and Royal Decree 214/2025). Parts of the public sector also have obligations.' },
            { title: 'Market demand', text: 'Customers, tenders, banks or grants may ask for data even if the law does not require it.' },
            { title: 'Voluntary choice', text: 'Measuring early improves readiness and credibility.' },
          ],
        },
        { heading: 'Registering is not the same as being obliged', text: 'For obliged private companies, joining the MITECO registry is generally voluntary. Check regional rules too.' },
        { heading: 'Notice', text: 'Informative summary, not legal advice. Check your case in the full guide and current regulations.' },
      ],
      actions: [l('Read the full regulatory guide (in Spanish)', web('es-obligatorio-calcular-la-huella-de-carbono-para-mi-empresa')), request],
    },
    measure: {
      title: 'Measure your footprint',
      lead: 'An organisation’s footprint is the greenhouse gas its activity emits, directly or indirectly. Each activity figure is multiplied by its emission factor.',
      flow: entityFlow,
      sections: [
        {
          heading: 'Scopes',
          items: [
            { title: 'Scope 1', text: 'Direct emissions: fuels, vehicles and refrigerant gases.' },
            { title: 'Scope 2', text: 'Electricity consumed.' },
            { title: 'Scope 3', text: 'Other indirect emissions: travel, purchases, waste or outsourced services.' },
          ],
        },
        {
          heading: 'How to start',
          ordered: true,
          list: ['Choose the calculation year.', 'Define which areas and activities you include.', 'Gather bills and consumption data.', 'Apply the official emission factors.'],
        },
      ],
      actions: [request],
      sources: [l('Reduction plan', P.reduction), l('Website footprint', web('en/web-measurement')), original('en/co2-measurement')],
    },
    reduction: {
      title: 'Reduction plan',
      lead: 'We turn your emissions inventory into concrete, phased and verifiable actions.',
      flow: entityFlow,
      sections: [
        {
          heading: 'Five phases',
          ordered: true,
          items: [
            { title: 'Diagnosis', text: 'Find the main emission hot spots.' },
            { title: 'Measures', text: 'Match each hot spot with a catalogue of actions.' },
            { title: 'Roadmap', text: 'Prioritise by impact, cost and maturity.' },
            { title: 'Implementation', text: 'Targets, indicators and owners.' },
            { title: 'Follow-up', text: 'Recalculate the footprint every year.' },
          ],
        },
      ],
      actions: [request],
      sources: [original('en/reduction-plan')],
    },
    miteco: {
      title: 'MITECO registry',
      lead: 'The official registry of carbon footprint, offsetting and absorption projects of Spain’s Ministry for the Ecological Transition. We help you prepare and file your application.',
      flow: entityFlow,
      actions: [request],
      sections: [
        {
          heading: 'How we support you',
          ordered: true,
          items: [
            { title: 'Calculation', text: 'With official emission factors and tools.' },
            { title: 'Reduction plan', text: 'Five-year targets and measures.' },
            { title: 'Application', text: 'Documents, evidence and electronic signature.' },
            { title: 'Follow-up', text: 'Until the Ministry decides, and at the yearly renewal.' },
          ],
        },
        { heading: 'Cost', text: 'Filing with MITECO is free. So is our support for organisations without the means to do it themselves; others may donate.' },
        { heading: 'Keep in mind', text: 'Only MITECO grants the label, limited to the year and scope registered. It does not certify the whole organisation as sustainable or guarantee points in a tender: that depends on each specification.' },
      ],
      sources: [
        l('MITECO footprint registry (in Spanish)', EXT.miteco),
        l('Step-by-step guide', web('en/miteco-registration-step-by-step-2026-free-guide-and-help')),
        l('Download the kit (PDF, in Spanish)', EXT.mitecoGuidePdf),
        original('en/miteco-registration'),
      ],
    },
    risks: {
      title: 'Risks of not managing your footprint',
      lead: 'The biggest risk is not knowing which risks you are building up.',
      flow: entityFlow,
      sections: [
        {
          heading: 'What can happen',
          items: [
            { title: 'Regulatory', text: 'Having to improvise when a requirement arrives.' },
            { title: 'Financial', text: 'Missing inefficiencies and savings.' },
            { title: 'Commercial', text: 'Losing customers or tenders for lack of data.' },
          ],
        },
      ],
      actions: [request, l('Free course for organisations', EXT.courseEntities)],
      sources: [l('See the ten risks', web('en/risks-of-not-managing-the-carbon-footprint-in-companies-and-organizations'))],
    },
    entitiesFaq: {
      title: 'Organisations FAQ',
      lead: 'What to know before requesting a project.',
      flow: entityFlow,
      faq: [
        { q: 'What services are there?', a: 'Support to measure, reduce and offset your footprint, register it with MITECO and communicate your commitment.' },
        { q: 'Is it free?', a: 'Support is free for organisations without the means to do it themselves. Others may donate.' },
        { q: 'Is there staff training?', a: 'Yes, the service includes training and there is a dedicated Campus course.', href: EXT.courseEntities, link: 'See the course' },
        { q: 'Do you help with the reduction plan?', a: 'Yes: targets, actions and follow-up.', href: P.reduction, link: 'See the plan' },
        { q: 'How do I apply?', a: 'With the request form, an interview, by phone or by email.', href: EXT.entityRequest, link: 'Request a project' },
      ],
      actions: [request, l('Other questions', P.contact)],
      sources: [original('en/entities-frequently-asked-questions')],
    },
    volunteers: {
      title: 'Volunteering',
      lead: 'Train online for free, with a mentor, and help people and organisations reduce their footprint.',
      flow: volunteerFlow(0),
      actions: [l('See the itinerary', P.itinerary), booking],
      sections: [
        {
          heading: 'What you get',
          items: [
            { title: 'Training', text: 'In levels, at your own pace.' },
            { title: 'Mentoring', text: 'Support at every stage.' },
            { title: 'Practice', text: 'Real projects with organisations.' },
            { title: 'Recognition', text: 'Digital ID cards and certificates of hours and projects.' },
          ],
        },
      ],
      sources: [
        l('Areas to collaborate', P.areas),
        l('Frequently asked questions', P.volunteersFaq),
        l('Impact stories', web('en/volunteers-impact-stories')),
        l('Openings on Hacesfalta (in Spanish)', EXT.hacesfalta),
        original('en/carbon-footprint-association-volunteers'),
      ],
    },
    itinerary: {
      title: 'Training itinerary',
      lead: 'From calculating your footprint to leading projects with organisations. 100% online and free.',
      flow: volunteerFlow(1),
      sections: [
        {
          heading: 'Levels',
          items: [
            { title: '0 · Personal footprint', text: 'Compulsory basic course, tutoring and personal plan.' },
            { title: '1 · Ambassador', text: 'Outreach, EcoGestos and group activities.' },
            { title: '2 · Collaborator', text: 'Three courses, tutoring and practice to support an organisation.' },
            { title: '3 · Member', text: 'Training for your area and your own projects.' },
          ],
        },
        { heading: 'Next step', text: 'Book a welcome interview to start signing up. You can also fill in the new volunteer questionnaire.' },
      ],
      actions: [booking, l('Volunteer questionnaire (in Spanish)', EXT.volunteerForm)],
      sources: [l('Start the basic course', EXT.courseCitizens), original('en/volunteer-training-itinerary')],
    },
    areas: {
      title: 'Areas to collaborate',
      lead: 'Choose according to your interests and time.',
      flow: volunteerFlow(0),
      sections: [
        {
          heading: 'Areas',
          items: [
            { title: 'Internal training and Campus' },
            { title: 'Internal projects and community impact' },
            { title: 'Footprint projects with organisations' },
            { title: 'Volunteer management' },
            { title: 'Communication and impact storytelling' },
            { title: 'General secretariat' },
          ],
        },
        {
          heading: 'Chapters',
          items: [
            { title: 'Sector chapters', text: 'Solutions for sectors such as tourism or energy.', href: web('en/technical-chapters') },
            { title: 'Regional chapters', text: 'Local support for citizens and organisations.', href: web('capitulos-territoriales') },
          ],
        },
      ],
      actions: [booking],
      sources: [l('Roles and mentors', web('en/roles-and-mentors')), original('en/guide-to-association-areas-where-to-collaborate')],
    },
    volunteersFaq: {
      title: 'Volunteers FAQ',
      lead: 'Before you book your interview.',
      flow: volunteerFlow(0),
      faq: [
        { q: 'Do I need experience?', a: 'Not for the first levels. Advanced roles require previous levels or professional experience.' },
        { q: 'Is there a cost?', a: 'No. Training is free and a volunteering commitment is asked for.' },
        { q: 'How do I start?', a: 'With the personal footprint course or by booking a 30-minute interview.', href: EXT.volunteerBooking, link: 'Book an interview' },
        { q: 'Is it recognised?', a: 'Digital ID cards per role and certificates of hours and projects signed by the Association.' },
        { q: 'Will I use what I learn?', a: 'Yes, through practice and real projects.' },
      ],
      actions: [booking],
      sources: [original('en/volunteers-frequently-asked-questions')],
    },
    faq: {
      title: 'Frequently asked questions',
      lead: 'Choose your profile.',
      sections: [
        {
          heading: 'Profiles',
          items: [
            { title: 'Citizens', href: P.citizensFaq },
            { title: 'Organisations', href: P.entitiesFaq },
            { title: 'Volunteers', href: P.volunteersFaq },
          ],
        },
      ],
      actions: [l('I can’t find my answer', P.contact)],
    },
    contact: {
      title: 'Contact',
      lead: 'Tell us who you are and what you need. If you represent an organisation, include its type and your priorities.',
      contact: true,
      actions: [l('Contact form (in Spanish)', EXT.contactForm)],
      sections: [
        {
          heading: 'Welcome interviews',
          items: [
            { title: 'Organisations', href: EXT.entityBooking, link: 'Choose day and time' },
            { title: 'Volunteers', href: EXT.volunteerBooking, link: 'Choose day and time' },
          ],
        },
      ],
      sources: [original('en/contact-for-free-services')],
    },
  },
};
