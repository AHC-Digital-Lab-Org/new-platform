import { beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import { env } from '#infrastructure/config/env.js';
import { ROLES } from '#shared/roles.js';
import { gestoRecords } from '../ecogestos.data.js';

const db = vi.hoisted(() => ({
  user: { findUnique: vi.fn() },
  ecogestoGesto: { groupBy: vi.fn(), findMany: vi.fn(), count: vi.fn(), findUnique: vi.fn() },
  ecogestoPlanItem: {
    findMany: vi.fn(),
    findFirst: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    deleteMany: vi.fn(),
  },
}));

vi.mock('#infrastructure/database/prisma.js', () => ({ prisma: db }));

const { createApp } = await import('../../../app.js');

const bearer = `Bearer ${jwt.sign({ sub: 'user-1', tipo: ROLES.USER, v: 0 }, env.jwtSecret, { expiresIn: '1h' })}`;
const row = (codigo, id = 1) => ({ id, ...gestoRecords.find((g) => g.codigo === codigo) });
const planRow = (codigo, estado = 'pendiente') => ({
  id: 7,
  userId: 'user-1',
  estado,
  creadoEn: new Date('2026-01-02T03:04:05.000Z'),
  gesto: row(codigo),
});
const GESTO_KEYS = [
  'codigo', 'nombre', 'resumen', 'categoria', 'subcategoria', 'perfiles', 'dificultad', 'coste',
  'impactoTexto', 'impactoMinKg', 'impactoMaxKg', 'periodo', 'pasos', 'evidencia', 'fuente', 'icono',
].sort();

beforeEach(() => {
  vi.resetAllMocks();
  db.user.findUnique.mockResolvedValue({ tokenVersion: 0, tipoUsuario: ROLES.USER, estado: 'activo' });
});

describe('catálogo público', () => {
  it('lista las categorías con su total', async () => {
    db.ecogestoGesto.groupBy.mockResolvedValue([{ categoria: 'Agua', _count: { _all: 5 } }]);

    const res = await request(createApp()).get('/api/ecogestos/categorias');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ items: [{ nombre: 'Agua', total: 5 }] });
    expect(db.ecogestoGesto.findUnique).not.toHaveBeenCalled();
  });

  it('devuelve la forma del contrato, sin id interno', async () => {
    db.ecogestoGesto.findMany.mockResolvedValue([row('ECO-MOV-001')]);
    db.ecogestoGesto.count.mockResolvedValue(1);

    const res = await request(createApp()).get('/api/ecogestos');

    expect(res.body).toMatchObject({ total: 1, page: 1, pageSize: 20 });
    expect(Object.keys(res.body.items[0]).sort()).toEqual(GESTO_KEYS);
    expect(res.body.items[0].perfiles).toEqual(['ciudadano', 'familia', 'empleado']);
  });

  it('aplica los filtros y la paginación, e ignora los vacíos', async () => {
    db.ecogestoGesto.findMany.mockResolvedValue([]);
    db.ecogestoGesto.count.mockResolvedValue(0);

    await request(createApp()).get('/api/ecogestos?q=bici&perfil=familia&coste=bajo&categoria=&page=2&pageSize=5');

    expect(db.ecogestoGesto.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        skip: 5,
        take: 5,
        where: {
          coste: 'bajo',
          perfiles: { contains: '|familia|' },
          OR: expect.arrayContaining([{ nombre: { contains: 'bici' } }]),
        },
      }),
    );
  });

  it.each(['page=0', 'pageSize=101', 'perfil=a%7Cb', 'q=a&q=b'])('rechaza %s', async (query) => {
    const res = await request(createApp()).get(`/api/ecogestos?${query}`);
    expect(res.status).toBe(400);
  });

  it('obtiene un gesto por código e interpreta los pasos guardados como texto', async () => {
    const stored = row('ECO-MOV-001');
    db.ecogestoGesto.findUnique.mockResolvedValue({ ...stored, pasos: JSON.stringify(stored.pasos) });

    const res = await request(createApp()).get('/api/ecogestos/ECO-MOV-001');

    expect(res.status).toBe(200);
    expect(res.body.pasos).toEqual(stored.pasos);
  });

  it('responde 404 si el código no existe', async () => {
    db.ecogestoGesto.findUnique.mockResolvedValue(null);

    const res = await request(createApp()).get('/api/ecogestos/ECO-XXX-999');

    expect(res.status).toBe(404);
  });
});

describe('plan personal', () => {
  it.each([
    ['get', '/api/ecogestos/plan'],
    ['post', '/api/ecogestos/plan'],
    ['patch', '/api/ecogestos/plan/ECO-MOV-001'],
    ['delete', '/api/ecogestos/plan/ECO-MOV-001'],
  ])('%s %s exige sesión', async (method, url) => {
    const res = await request(createApp())[method](url);
    expect(res.status).toBe(401);
  });

  it('devuelve solo el plan propio con el resumen de impacto', async () => {
    db.ecogestoPlanItem.findMany.mockResolvedValue([
      planRow('ECO-MOV-002', 'completado'), // 200-900
      planRow('ECO-MOV-007', 'en_curso'), // 30-80
      planRow('ECO-AGU-001', 'completado'), // sin cifra
    ]);

    const res = await request(createApp()).get('/api/ecogestos/plan').set('Authorization', bearer);

    expect(db.ecogestoPlanItem.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { userId: 'user-1' } }),
    );
    expect(res.body.resumen).toEqual({
      total: 3,
      completados: 2,
      impactoMinKg: 230,
      impactoMaxKg: 980,
      logradoMinKg: 200,
      logradoMaxKg: 900,
    });
    expect(Object.keys(res.body.items[0]).sort()).toEqual(['codigo', 'creadoEn', 'estado', 'gesto']);
  });

  it('añade un gesto para la persona autenticada', async () => {
    db.ecogestoGesto.findUnique.mockResolvedValue({ id: 3 });
    db.ecogestoPlanItem.create.mockResolvedValue(planRow('ECO-MOV-001'));

    const res = await request(createApp())
      .post('/api/ecogestos/plan')
      .set('Authorization', bearer)
      .send({ codigo: 'ECO-MOV-001' });

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ codigo: 'ECO-MOV-001', estado: 'pendiente', creadoEn: '2026-01-02T03:04:05.000Z' });
    expect(db.ecogestoPlanItem.create).toHaveBeenCalledWith(
      expect.objectContaining({ data: { userId: 'user-1', gestoId: 3 } }),
    );
  });

  it('responde 409 si ya está en el plan', async () => {
    db.ecogestoGesto.findUnique.mockResolvedValue({ id: 3 });
    db.ecogestoPlanItem.create.mockRejectedValue(Object.assign(new Error('unique'), { code: 'P2002' }));

    const res = await request(createApp())
      .post('/api/ecogestos/plan')
      .set('Authorization', bearer)
      .send({ codigo: 'ECO-MOV-001' });

    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe('CONFLICT');
  });

  it('responde 404 al añadir un código inexistente', async () => {
    db.ecogestoGesto.findUnique.mockResolvedValue(null);

    const res = await request(createApp())
      .post('/api/ecogestos/plan')
      .set('Authorization', bearer)
      .send({ codigo: 'ECO-XXX-999' });

    expect(res.status).toBe(404);
    expect(db.ecogestoPlanItem.create).not.toHaveBeenCalled();
  });

  it('no admite indicar otro usuario en el cuerpo', async () => {
    const res = await request(createApp())
      .post('/api/ecogestos/plan')
      .set('Authorization', bearer)
      .send({ codigo: 'ECO-MOV-001', userId: 'otra-persona' });

    expect(res.status).toBe(400);
    expect(db.ecogestoPlanItem.create).not.toHaveBeenCalled();
  });

  it('cambia el estado buscando solo en el plan propio', async () => {
    db.ecogestoPlanItem.findFirst.mockResolvedValue({ id: 7 });
    db.ecogestoPlanItem.update.mockResolvedValue(planRow('ECO-MOV-001', 'completado'));

    const res = await request(createApp())
      .patch('/api/ecogestos/plan/ECO-MOV-001')
      .set('Authorization', bearer)
      .send({ estado: 'completado' });

    expect(res.status).toBe(200);
    expect(res.body.estado).toBe('completado');
    expect(db.ecogestoPlanItem.findFirst).toHaveBeenCalledWith(
      expect.objectContaining({ where: { userId: 'user-1', gesto: { codigo: 'ECO-MOV-001' } } }),
    );
  });

  it('rechaza un estado desconocido', async () => {
    const res = await request(createApp())
      .patch('/api/ecogestos/plan/ECO-MOV-001')
      .set('Authorization', bearer)
      .send({ estado: 'hecho' });

    expect(res.status).toBe(400);
  });

  it('responde 404 al cambiar un gesto que no está en el plan', async () => {
    db.ecogestoPlanItem.findFirst.mockResolvedValue(null);

    const res = await request(createApp())
      .patch('/api/ecogestos/plan/ECO-MOV-001')
      .set('Authorization', bearer)
      .send({ estado: 'en_curso' });

    expect(res.status).toBe(404);
    expect(db.ecogestoPlanItem.update).not.toHaveBeenCalled();
  });

  it('elimina del plan propio con 204, o 404 si no estaba', async () => {
    db.ecogestoPlanItem.deleteMany.mockResolvedValueOnce({ count: 1 }).mockResolvedValueOnce({ count: 0 });
    const app = createApp();
    const remove = () => request(app).delete('/api/ecogestos/plan/ECO-MOV-001').set('Authorization', bearer);

    expect((await remove()).status).toBe(204);
    expect((await remove()).status).toBe(404);
    expect(db.ecogestoPlanItem.deleteMany).toHaveBeenCalledWith({
      where: { userId: 'user-1', gesto: { codigo: 'ECO-MOV-001' } },
    });
  });
});
