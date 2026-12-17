export const gesto = {
  codigo: 'ECO-MOV-001',
  nombre: 'Planificar rutas eficientes',
  resumen: 'Organiza tus viajes',
  categoria: 'Movilidad y transporte',
  subcategoria: 'Organización',
  perfiles: ['ciudadano', 'familia'],
  dificultad: 'muy fácil',
  coste: 'sin coste',
  impactoTexto: 'Estimación AHC: 15-40 kg CO2/año',
  impactoMinKg: 15,
  impactoMaxKg: 40,
  periodo: 'anual',
  pasos: ['1. Revisa el mapa', '2. Agrupa los recados'],
  evidencia: 'Captura de la ruta',
  fuente: 'estimación AHC',
  icono: 'route',
  etiquetas: {
    categoria: 'Movilidad y transporte',
    subcategoria: 'Organización',
    dificultad: 'muy fácil',
    coste: 'sin coste',
    periodo: 'anual',
    perfiles: ['ciudadano', 'familia'],
  },
};

export const planCon = (estado) => ({
  items: [{ codigo: gesto.codigo, estado, creadoEn: '2026-01-01T00:00:00Z', gesto }],
  resumen: {
    total: 1,
    completados: estado === 'completado' ? 1 : 0,
    impactoMinKg: 15,
    impactoMaxKg: 40,
    logradoMinKg: estado === 'completado' ? 15 : 0,
    logradoMaxKg: estado === 'completado' ? 40 : 0,
  },
});
