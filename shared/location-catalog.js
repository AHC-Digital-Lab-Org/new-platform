import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

// Se leen los JSON del paquete en vez de importar `country-state-city`: su índice retiene en memoria
// ~150 000 ciudades como objetos (con estado y coordenadas) y aquí solo hacen falta los nombres.
const require = createRequire(import.meta.url);
const readAsset = (file) =>
  JSON.parse(
    readFileSync(require.resolve(`country-state-city/lib/assets/${file}`), 'utf8'),
  );

const countryNames = new Intl.DisplayNames(['es'], { type: 'region' });

export const normalizeLocation = (value) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase()
    .trim();

export const countries = readAsset('country.json')
  .map(({ isoCode, name }) => ({
    code: isoCode,
    name: countryNames.of(isoCode) || name,
  }))
  .sort((a, b) => a.name.localeCompare(b.name, 'es'));

const countryByName = new Map(
  countries.map(({ code, name }) => [normalizeLocation(name), code]),
);
const cityNamesByCountry = new Map();
const cityNameSetsByCountry = new Map();
const citySearchIndexesByCountry = new Map();

export const getCountryCode = (name) =>
  countryByName.get(normalizeLocation(name));

// city.json: [nombre, país, estado, latitud, longitud]. Se agrupa por país una sola vez.
let rawCityNamesByCountry;
const getRawCityNames = (countryCode) => {
  if (!rawCityNamesByCountry) {
    rawCityNamesByCountry = new Map();
    for (const [name, code] of readAsset('city.json')) {
      const names = rawCityNamesByCountry.get(code);
      if (names) names.push(name);
      else rawCityNamesByCountry.set(code, [name]);
    }
  }
  return rawCityNamesByCountry.get(countryCode) ?? [];
};

export const getCityNames = (countryCode) => {
  if (!cityNamesByCountry.has(countryCode)) {
    // El primer sort() fija el desempate entre nombres que localeCompare considera iguales.
    const names = [...new Set(getRawCityNames(countryCode))]
      .sort()
      .sort((a, b) => a.localeCompare(b));
    cityNamesByCountry.set(countryCode, names);
    cityNameSetsByCountry.set(
      countryCode,
      new Set(names.map(normalizeLocation)),
    );
  }
  return cityNamesByCountry.get(countryCode);
};

export const getNormalizedCitySearchIndex = (countryCode) => {
  if (!citySearchIndexesByCountry.has(countryCode)) {
    const seen = new Set();
    const index = getCityNames(countryCode).flatMap((name) => {
      const normalizedName = normalizeLocation(name);
      if (seen.has(normalizedName)) return [];
      seen.add(normalizedName);
      return [[normalizedName, name]];
    });
    citySearchIndexesByCountry.set(countryCode, index);
  }
  return citySearchIndexesByCountry.get(countryCode);
};

export const isValidCity = (countryCode, cityName) => {
  getCityNames(countryCode);
  return cityNameSetsByCountry
    .get(countryCode)
    .has(normalizeLocation(cityName));
};
