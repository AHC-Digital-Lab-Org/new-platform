import { gestoRecords } from './ecogestos.data.js';

// Idempotente: inserta los gestos nuevos y actualiza los existentes por código, sin borrar nada.
export const seedEcogestos = async (prisma) => {
  for (const record of gestoRecords) {
    await prisma.ecogestoGesto.upsert({
      where: { codigo: record.codigo },
      create: record,
      update: record,
    });
  }
  return gestoRecords.length;
};
