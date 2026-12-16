import { prisma } from '#infrastructure/database/prisma.js';
import { AppError, NotFoundError } from '#shared/errors/index.js';

const toGesto = ({ id: _id, perfiles, pasos, ...gesto }) => ({
  ...gesto,
  perfiles: perfiles.split('|').filter(Boolean),
  // En MariaDB, JSON es un alias de texto y el valor puede llegar sin interpretar.
  pasos: typeof pasos === 'string' ? JSON.parse(pasos) : pasos,
});

const toPlanItem = ({ estado, creadoEn, gesto }) => ({
  codigo: gesto.codigo,
  estado,
  creadoEn,
  gesto: toGesto(gesto),
});

const gestoNotFound = () => new NotFoundError('EcoGesto no encontrado');
const planItemNotFound = () => new NotFoundError('El EcoGesto no está en tu plan');

export const listCategorias = async () => {
  const groups = await prisma.ecogestoGesto.groupBy({
    by: ['categoria'],
    _count: { _all: true },
    orderBy: { categoria: 'asc' },
  });
  return { items: groups.map((g) => ({ nombre: g.categoria, total: g._count._all })) };
};

export const listGestos = async ({ q, categoria, perfil, dificultad, coste, page, pageSize }) => {
  const where = {
    ...(categoria && { categoria }),
    ...(dificultad && { dificultad }),
    ...(coste && { coste }),
    ...(perfil && { perfiles: { contains: `|${perfil}|` } }),
    ...(q && {
      OR: ['codigo', 'nombre', 'resumen', 'subcategoria'].map((field) => ({ [field]: { contains: q } })),
    }),
  };
  const [items, total] = await Promise.all([
    prisma.ecogestoGesto.findMany({ where, orderBy: { codigo: 'asc' }, skip: (page - 1) * pageSize, take: pageSize }),
    prisma.ecogestoGesto.count({ where }),
  ]);
  return { items: items.map(toGesto), total, page, pageSize };
};

export const getGesto = async (codigo) => {
  const gesto = await prisma.ecogestoGesto.findUnique({ where: { codigo } });
  if (!gesto) throw gestoNotFound();
  return toGesto(gesto);
};

const sumKg = (items, field) =>
  Math.round(items.reduce((total, item) => total + (item.gesto[field] ?? 0), 0) * 100) / 100;

export const getPlan = async (userId) => {
  const rows = await prisma.ecogestoPlanItem.findMany({
    where: { userId },
    include: { gesto: true },
    orderBy: [{ creadoEn: 'asc' }, { id: 'asc' }],
  });
  const items = rows.map(toPlanItem);
  const completados = items.filter((item) => item.estado === 'completado');
  return {
    items,
    // Los gestos sin cifra anual (null) no suman.
    resumen: {
      total: items.length,
      completados: completados.length,
      impactoMinKg: sumKg(items, 'impactoMinKg'),
      impactoMaxKg: sumKg(items, 'impactoMaxKg'),
      logradoMinKg: sumKg(completados, 'impactoMinKg'),
      logradoMaxKg: sumKg(completados, 'impactoMaxKg'),
    },
  };
};

export const addPlanItem = async (userId, codigo) => {
  const gesto = await prisma.ecogestoGesto.findUnique({ where: { codigo }, select: { id: true } });
  if (!gesto) throw gestoNotFound();

  try {
    const row = await prisma.ecogestoPlanItem.create({
      data: { userId, gestoId: gesto.id },
      include: { gesto: true },
    });
    return toPlanItem(row);
  } catch (err) {
    // La restricción única (usuario, gesto) también cubre dos altas simultáneas.
    if (err.code === 'P2002') {
      throw new AppError(409, 'CONFLICT', 'El EcoGesto ya está en tu plan');
    }
    throw err;
  }
};

export const updatePlanItem = async (userId, codigo, estado) => {
  const current = await prisma.ecogestoPlanItem.findFirst({
    where: { userId, gesto: { codigo } },
    select: { id: true },
  });
  if (!current) throw planItemNotFound();

  const row = await prisma.ecogestoPlanItem.update({
    where: { id: current.id },
    data: { estado },
    include: { gesto: true },
  });
  return toPlanItem(row);
};

export const removePlanItem = async (userId, codigo) => {
  const { count } = await prisma.ecogestoPlanItem.deleteMany({ where: { userId, gesto: { codigo } } });
  if (count === 0) throw planItemNotFound();
};
