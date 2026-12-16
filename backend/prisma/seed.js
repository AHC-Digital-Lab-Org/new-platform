import { PrismaClient } from '@prisma/client';
import { seedEcogestos } from '../src/modules/ecogestos/ecogestos.seed.js';

const prisma = new PrismaClient();

try {
  const total = await seedEcogestos(prisma);
  console.log(`Seed: ${total} EcoGestos cargados o actualizados`);
} finally {
  await prisma.$disconnect();
}
