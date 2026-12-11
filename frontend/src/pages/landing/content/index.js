import { ca } from './ca.js';
import { en } from './en.js';
import { es } from './es.js';

export const DEFAULT_LANGUAGE = 'es';

export const LANGUAGES = [
  { code: 'es', label: 'Español', shortLabel: 'ES' },
  { code: 'ca', label: 'Català', shortLabel: 'CA' },
  { code: 'en', label: 'English', shortLabel: 'EN' },
];

const contents = { es, ca, en };

export const isSupported = (code) => Object.hasOwn(contents, code);

export const getContent = (code) => contents[code] ?? contents[DEFAULT_LANGUAGE];
