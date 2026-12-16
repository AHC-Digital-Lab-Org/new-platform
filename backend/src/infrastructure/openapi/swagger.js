import { createRequire } from 'node:module';

// Swagger solo se monta fuera de producción: sus dependencias se cargan al montarlo para que
// producción no pague su carga ni la generación de la especificación.
const require = createRequire(import.meta.url);

// Cada equipo documenta sus endpoints con comentarios `@openapi` en su *.routes.js.
// Aquí solo se recogen: no hay un fichero OpenAPI central que editar.
const buildSpec = () => require('swagger-jsdoc')({
  definition: {
    openapi: '3.0.3',
    info: { title: 'Web Platform API', version: '0.1.0' },
    servers: [{ url: '/api' }],
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      },
      schemas: {
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'object',
              properties: {
                code: { type: 'string' },
                message: { type: 'string' },
                details: {},
              },
            },
          },
        },
      },
    },
  },
  apis: [
    'src/platform/**/*.routes.js',
    'src/modules/**/*.routes.js',
    'src/app.js',
  ],
});

export const mountSwagger = (app) => {
  const swaggerUi = require('swagger-ui-express');
  const openapiSpec = buildSpec();
  app.get('/api/docs.json', (_req, res) => res.json(openapiSpec));
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openapiSpec));
};
