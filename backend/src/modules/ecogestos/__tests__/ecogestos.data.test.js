import { describe, expect, it, vi } from 'vitest';
import { gestoRecords, parseImpact, stripNumbering } from '../ecogestos.data.js';
import { seedEcogestos } from '../ecogestos.seed.js';

const byCode = (codigo) => gestoRecords.find((gesto) => gesto.codigo === codigo);

describe('datos del catálogo', () => {
  it('carga los 50 gestos con códigos únicos', () => {
    expect(gestoRecords).toHaveLength(50);
    expect(new Set(gestoRecords.map((g) => g.codigo)).size).toBe(50);
  });

  it('quita la numeración inicial de los pasos sin tocar las cifras del texto', () => {
    expect(stripNumbering('1. Revisa el mapa')).toBe('Revisa el mapa');
    expect(stripNumbering('2.000 litros')).toBe('2.000 litros');
    expect(gestoRecords.flatMap((g) => g.pasos).filter((p) => /^\d+[.)]\s/.test(p))).toEqual([]);
  });

  it.each([
    ['200-900 kg CO2/año según km diarios', 200, 900],
    ['80-200 kg CO2eq/año en hogar de 3 personas', 80, 200],
    ['0,5-2 kg de plástico/año; 2-8 kg CO2/año', 2, 8],
    ['2-8 kg de plástico/año evitados; 10-30 kg CO2/año', 10, 30],
  ])('extrae el rango anual de CO2 de «%s»', (texto, min, max) => {
    expect(parseImpact(texto)).toEqual({ impactoMinKg: min, impactoMaxKg: max });
  });

  it.each([
    'ECO-MOV-010', // depende del vuelo
    'ECO-ENE-010', // potencial que identifica la auditoría
    'ECO-AGU-001', // litros de agua
    'ECO-FIN-001', // impacto indirecto
    'ECO-OCI-001', // incalculable
    'ECO-OCI-002', // por cada objeto
  ])('deja sin cifra %s', (codigo) => {
    expect(byCode(codigo)).toMatchObject({ impactoMinKg: null, impactoMaxKg: null });
  });

  it('solo deja sin cifra los gestos sin un valor anual de CO2 claro', () => {
    expect(gestoRecords.filter((g) => g.impactoMinKg === null).map((g) => g.codigo)).toEqual([
      'ECO-MOV-010', 'ECO-ENE-010',
      'ECO-AGU-001', 'ECO-AGU-002', 'ECO-AGU-003', 'ECO-AGU-004', 'ECO-AGU-005',
      'ECO-FIN-001', 'ECO-FIN-002', 'ECO-OCI-001', 'ECO-OCI-002',
    ]);
  });
});

describe('seedEcogestos', () => {
  it('es idempotente: hace upsert por código y no borra', async () => {
    const rows = new Map();
    const upsert = vi.fn(async ({ where, create, update }) => {
      rows.set(where.codigo, rows.has(where.codigo) ? { ...rows.get(where.codigo), ...update } : create);
    });
    const prisma = { ecogestoGesto: { upsert } };

    await seedEcogestos(prisma);
    await seedEcogestos(prisma);

    expect(rows.size).toBe(50);
    expect(upsert).toHaveBeenCalledTimes(100);
  });
});
