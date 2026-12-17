import { ca } from './ca.js';
import { en } from './en.js';
import { es } from './es.js';

const contents = { es, ca, en };

export const getSite = (language) => contents[language] ?? es;
