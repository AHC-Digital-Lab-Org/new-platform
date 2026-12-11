import { describe, expect, it } from 'vitest';
import { ca } from './ca.js';
import { en } from './en.js';
import { es } from './es.js';

const paths = (value, prefix = '') => {
  if (Array.isArray(value)) {
    return [
      `${prefix}[${value.length}]`,
      ...value.flatMap((item, index) => paths(item, `${prefix}[${index}]`)),
    ];
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) =>
      paths(item, `${prefix}.${key}`),
    );
  }
  return [prefix];
};

const hrefs = (value) => {
  if (Array.isArray(value)) return value.flatMap(hrefs);
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) =>
      key === 'href' ? [item] : hrefs(item),
    );
  }
  return [];
};

describe('landing locale content', () => {
  it.each([
    ['ca', ca],
    ['en', en],
  ])('%s has the same content structure as es', (_code, content) => {
    expect(paths(content)).toEqual(paths(es));
  });

  it.each([
    ['ca', ca],
    ['en', en],
  ])('%s links to the same destinations as es', (_code, content) => {
    expect(hrefs(content)).toEqual(hrefs(es));
  });

  it('has a home navigation label and three audience cards', () => {
    expect(es.header.home).toBeTruthy();
    expect(es.audiences.items).toHaveLength(3);
  });
});
