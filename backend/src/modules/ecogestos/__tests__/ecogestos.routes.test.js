import { beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import { env } from '#infrastructure/config/env.js';
import { ROLES } from '#shared/roles.js';

const { findUnique, productCreate } = vi.hoisted(() => ({
  findUnique: vi.fn(),
  productCreate: vi.fn(),
}));

vi.mock('#infrastructure/database/prisma.js', () => ({
  prisma: { user: { findUnique }, product: { create: productCreate } },
}));
vi.mock('#platform/audit/index.js', () => ({ audit: vi.fn() }));

const { createApp } = await import('../../../app.js');

const token = (tipo) =>
  jwt.sign({ sub: 'user-1', tipo, v: 0 }, env.jwtSecret, { expiresIn: '1h' });

const nuevoProducto = { name: 'Botella reutilizable', priceCents: 500 };

describe('POST /api/ecogestos/products — autorización', () => {
  beforeEach(() => {
    findUnique.mockReset();
    productCreate.mockReset();
    productCreate.mockImplementation(async ({ data }) => ({ id: 1, ...data }));
  });

  it('rechaza peticiones sin token', async () => {
    const res = await request(createApp()).post('/api/ecogestos/products').send(nuevoProducto);

    expect(res.status).toBe(401);
    expect(productCreate).not.toHaveBeenCalled();
  });

  it('rechaza a usuarios que no son administradores', async () => {
    findUnique.mockResolvedValue({ tokenVersion: 0, tipoUsuario: ROLES.USER, estado: 'activo' });

    const res = await request(createApp())
      .post('/api/ecogestos/products')
      .set('Authorization', `Bearer ${token(ROLES.USER)}`)
      .send(nuevoProducto);

    expect(res.status).toBe(403);
    expect(productCreate).not.toHaveBeenCalled();
  });

  it('permite crear productos a un administrador', async () => {
    findUnique.mockResolvedValue({ tokenVersion: 0, tipoUsuario: ROLES.ADMIN, estado: 'activo' });

    const res = await request(createApp())
      .post('/api/ecogestos/products')
      .set('Authorization', `Bearer ${token(ROLES.ADMIN)}`)
      .send(nuevoProducto);

    expect(res.status).toBe(201);
    expect(productCreate).toHaveBeenCalledOnce();
  });

  it('usa el rol guardado en la base de datos y no el del token', async () => {
    findUnique.mockResolvedValue({ tokenVersion: 0, tipoUsuario: ROLES.USER, estado: 'activo' });

    const res = await request(createApp())
      .post('/api/ecogestos/products')
      .set('Authorization', `Bearer ${token(ROLES.ADMIN)}`)
      .send(nuevoProducto);

    expect(res.status).toBe(403);
    expect(productCreate).not.toHaveBeenCalled();
  });
});
