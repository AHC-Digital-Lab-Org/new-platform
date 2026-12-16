import { Router } from 'express';
import { authenticate } from '#middleware/auth.middleware.js';
import { validate } from '#middleware/validate.middleware.js';
import * as controller from './ecogestos.controller.js';
import { addPlanItemBody, codigoParams, listGestosQuery, updatePlanItemBody } from './ecogestos.schema.js';

export const router = Router();

/**
 * @openapi
 * components:
 *   schemas:
 *     EcoGesto:
 *       type: object
 *       required: [codigo, nombre, resumen, categoria, subcategoria, perfiles, dificultad, coste, impactoTexto, impactoMinKg, impactoMaxKg, periodo, pasos, evidencia, fuente, icono]
 *       properties:
 *         codigo: { type: string, example: ECO-MOV-002 }
 *         nombre: { type: string }
 *         resumen: { type: string }
 *         categoria: { type: string }
 *         subcategoria: { type: string }
 *         perfiles: { type: array, items: { type: string } }
 *         dificultad: { type: string, example: fácil }
 *         coste: { type: string, example: sin coste }
 *         impactoTexto: { type: string, description: Texto literal de la fuente }
 *         impactoMinKg: { type: number, nullable: true, description: kg de CO2 al año; null si la fuente no da un valor claro }
 *         impactoMaxKg: { type: number, nullable: true }
 *         periodo: { type: string }
 *         pasos: { type: array, items: { type: string } }
 *         evidencia: { type: string }
 *         fuente: { type: string }
 *         icono: { type: string, description: Nombre de un icono de Material Symbols }
 *     EcoGestoPlanItem:
 *       type: object
 *       properties:
 *         codigo: { type: string }
 *         estado: { type: string, enum: [pendiente, en_curso, completado] }
 *         creadoEn: { type: string, format: date-time }
 *         gesto: { $ref: '#/components/schemas/EcoGesto' }
 *     EcoGestoPlan:
 *       type: object
 *       properties:
 *         items: { type: array, items: { $ref: '#/components/schemas/EcoGestoPlanItem' } }
 *         resumen:
 *           type: object
 *           properties:
 *             total: { type: integer }
 *             completados: { type: integer }
 *             impactoMinKg: { type: number }
 *             impactoMaxKg: { type: number }
 *             logradoMinKg: { type: number }
 *             logradoMaxKg: { type: number }
 *
 * /ecogestos/categorias:
 *   get:
 *     tags: [Ecogestos]
 *     summary: Lista las categorías y cuántos EcoGestos tiene cada una
 *     responses:
 *       200:
 *         description: Categorías
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 items:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       nombre: { type: string }
 *                       total: { type: integer }
 */
router.get('/categorias', controller.listCategorias);

/**
 * @openapi
 * /ecogestos:
 *   get:
 *     tags: [Ecogestos]
 *     summary: Busca en el catálogo de EcoGestos
 *     parameters:
 *       - { in: query, name: q, schema: { type: string }, description: 'Busca en código, nombre, resumen y subcategoría' }
 *       - { in: query, name: categoria, schema: { type: string } }
 *       - { in: query, name: perfil, schema: { type: string } }
 *       - { in: query, name: dificultad, schema: { type: string } }
 *       - { in: query, name: coste, schema: { type: string } }
 *       - { in: query, name: page, schema: { type: integer, default: 1 } }
 *       - { in: query, name: pageSize, schema: { type: integer, default: 20, maximum: 100 } }
 *     responses:
 *       200:
 *         description: Página de EcoGestos ordenada por código
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 items: { type: array, items: { $ref: '#/components/schemas/EcoGesto' } }
 *                 total: { type: integer }
 *                 page: { type: integer }
 *                 pageSize: { type: integer }
 *       400:
 *         description: Parámetros no válidos
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.get('/', validate({ query: listGestosQuery }), controller.list);

/**
 * @openapi
 * /ecogestos/plan:
 *   get:
 *     tags: [Ecogestos]
 *     summary: Devuelve el plan personal y su resumen de impacto
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Plan de la persona autenticada
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/EcoGestoPlan' }
 *       401:
 *         description: Falta el token o no es válido
 *   post:
 *     tags: [Ecogestos]
 *     summary: Añade un EcoGesto al plan
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [codigo]
 *             properties:
 *               codigo: { type: string }
 *     responses:
 *       201:
 *         description: Añadido en estado pendiente
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/EcoGestoPlanItem' }
 *       400:
 *         description: Datos no válidos
 *       401:
 *         description: Falta el token o no es válido
 *       404:
 *         description: El EcoGesto no existe
 *       409:
 *         description: Ya está en el plan
 */
router.get('/plan', authenticate, controller.getPlan);
router.post('/plan', authenticate, validate({ body: addPlanItemBody }), controller.addPlanItem);

/**
 * @openapi
 * /ecogestos/plan/{codigo}:
 *   patch:
 *     tags: [Ecogestos]
 *     summary: Cambia el estado de un EcoGesto del plan
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - { in: path, name: codigo, required: true, schema: { type: string } }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [estado]
 *             properties:
 *               estado: { type: string, enum: [pendiente, en_curso, completado] }
 *     responses:
 *       200:
 *         description: Elemento actualizado
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/EcoGestoPlanItem' }
 *       400:
 *         description: Datos no válidos
 *       401:
 *         description: Falta el token o no es válido
 *       404:
 *         description: No está en tu plan
 *   delete:
 *     tags: [Ecogestos]
 *     summary: Quita un EcoGesto del plan
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - { in: path, name: codigo, required: true, schema: { type: string } }
 *     responses:
 *       204:
 *         description: Eliminado del plan
 *       401:
 *         description: Falta el token o no es válido
 *       404:
 *         description: No está en tu plan
 */
router.patch(
  '/plan/:codigo',
  authenticate,
  validate({ params: codigoParams, body: updatePlanItemBody }),
  controller.updatePlanItem,
);
router.delete('/plan/:codigo', authenticate, validate({ params: codigoParams }), controller.removePlanItem);

/**
 * @openapi
 * /ecogestos/{codigo}:
 *   get:
 *     tags: [Ecogestos]
 *     summary: Obtiene un EcoGesto por su código
 *     parameters:
 *       - { in: path, name: codigo, required: true, schema: { type: string } }
 *     responses:
 *       200:
 *         description: EcoGesto
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/EcoGesto' }
 *       404:
 *         description: No existe
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.get('/:codigo', validate({ params: codigoParams }), controller.getByCodigo);
