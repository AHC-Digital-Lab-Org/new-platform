import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';

const production = {
  NODE_ENV: 'production',
  TOTP_ENCRYPTION_KEY: 'a'.repeat(64),
  CORS_ORIGIN: 'https://app.example.com',
  FRONTEND_URL: 'https://app.example.com',
  SMTP_HOST: 'smtp.example.com',
  TRUST_PROXY: '1',
  CONSENT_POLICY_VERSION: 'v1',
};

const loadEnv = async (overrides) => {
  vi.resetModules();
  for (const [name, value] of Object.entries({ ...production, ...overrides })) {
    vi.stubEnv(name, value);
  }
  return import('#infrastructure/config/env.js');
};

describe('Configuración de seguridad', () => {
  afterEach(() => vi.unstubAllEnvs());

  it.each([
    'dev-secret-no-usar-en-prod-development-only',
    'replace-this-example-with-a-random-secret-before-deploy',
  ])('producción rechaza un JWT_SECRET publicado en el repositorio: %s', async (secret) => {
    await expect(loadEnv({ JWT_SECRET: secret })).rejects.toThrow('JWT_SECRET');
  });

  it('producción acepta un secreto propio', async () => {
    await expect(loadEnv({ JWT_SECRET: 'x'.repeat(48) })).resolves.toBeDefined();
  });

  it('el frontend publica las cabeceras de seguridad', () => {
    const vercel = JSON.parse(
      readFileSync(new URL('../../../frontend/vercel.json', import.meta.url), 'utf8'),
    );
    const headers = Object.fromEntries(
      vercel.headers
        .find(({ source }) => source === '/(.*)')
        .headers.map(({ key, value }) => [key, value]),
    );

    expect(headers['Content-Security-Policy']).toContain("script-src 'self';");
    expect(headers['Content-Security-Policy']).toContain("frame-ancestors 'none'");
    expect(headers['Permissions-Policy']).toContain('camera=()');
  });
});
