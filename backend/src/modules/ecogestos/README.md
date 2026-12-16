# Módulo `ecogestos` (backend)

Catálogo de EcoGestos (acciones ecológicas) de la AHC y plan personal de cada usuario.

## Endpoints

| Método | Ruta | Sesión | Uso |
| --- | --- | --- | --- |
| `GET` | `/api/ecogestos/categorias` | No | Categorías con su número de gestos. |
| `GET` | `/api/ecogestos` | No | Catálogo paginado. Filtros: `q`, `categoria`, `perfil`, `dificultad`, `coste`, `page`, `pageSize` (máx. 100). |
| `GET` | `/api/ecogestos/:codigo` | No | Un gesto. |
| `GET` | `/api/ecogestos/plan` | Sí | Plan propio y resumen de impacto. |
| `POST` | `/api/ecogestos/plan` | Sí | Añade `{ codigo }`. `409` si ya está. |
| `PATCH` | `/api/ecogestos/plan/:codigo` | Sí | Cambia `{ estado }`: `pendiente`, `en_curso` o `completado`. |
| `DELETE` | `/api/ecogestos/plan/:codigo` | Sí | Quita el gesto del plan (`204`). |

El detalle de las respuestas está en Swagger (`/api/docs`).

## Idiomas

Todos los endpoints que devuelven textos aceptan `?lang=es|ca|en` (`es` por defecto; otro valor, `400`).
No cambian los códigos, los valores de filtro (`categoria`, `perfil`, `dificultad`, `coste`) ni las cifras:
los textos para mostrar de esos campos van en `etiquetas` (y en `etiqueta` para las categorías).
La búsqueda `q` usa el idioma pedido.

La base de datos guarda el español. El catalán y el inglés están en `data/i18n/`, indexados por código, y se
aplican al responder: no requieren migración ni `seed`. Al añadir o cambiar un gesto hay que actualizar ambos
ficheros; las pruebas comprueban que cubren el catálogo completo y conservan las cifras. Un gesto sin traducción
se sirve en español. Las traducciones no han pasado revisión lingüística ni de la AHC.

## Datos

`data/ecogestos.json` es una copia literal de `material/ecogestos.json` del repositorio
`AHC-Digital-Lab-Org/Ecogesto` (50 gestos). Para cargarlos, desde la raíz:

```bash
npm run db:deploy   # crea las tablas
npm run db:seed     # carga o actualiza el catálogo
```

El seed hace `upsert` por código: se puede repetir sin duplicar y no borra gestos ni planes.
**También hay que ejecutarlo en producción**; sin él, el catálogo está vacío.

## Impacto

`impactoTexto` conserva el texto de la fuente. `impactoMinKg` e `impactoMaxKg` (kg de CO₂ al año) solo se
rellenan cuando el texto trae un rango anual explícito en kg de CO₂; no se estima ni se convierte nada. Quedan
en `null` los gestos medidos en litros de agua, los de impacto indirecto o incalculable y los que dependen
del caso («Variable», «Varía», «por cada objeto»).

En el resumen del plan, los gestos con `null` cuentan en `total` y `completados` pero no suman kg. Las cifras
son estimaciones orientativas, muchas pendientes de validación metodológica.

## Fuera de alcance

Tutoría y validación de resultados, insignias, recompensas, administración del catálogo y Moodle.

La tabla `ecogestos_products` (tienda de ejemplo) se conserva en la base de datos, sin endpoints.
