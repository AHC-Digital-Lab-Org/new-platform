# Chatbot — frontend

## Estado actual

La interfaz envía `question`, `history` (últimos 10 turnos de intercambios completos, con la firma de cada respuesta) y `locale`, y traduce los errores por código en es/ca/en (`messages.js`). El estado vive en `useChat.js` y la vista en `components/`. Las pruebas están en `__tests__/`.

## Contrato del backend

`POST /api/chatbot/ask`

```js
ask({
  question: '¿Qué es un EcoGesto?',
  history: [{ role: 'user', text: 'Hola' }],
  locale: 'es',
});
```

El backend acepta `history` opcional con hasta 10 mensajes `user`/`assistant` y `locale` opcional (`es`, `ca`, `en`). Responde `{ answer, sources }`. Códigos que deberá manejar la interfaz:

- `CHATBOT_BUSY`: espera un poco antes de reintentar.
- `CHATBOT_UNAVAILABLE`: servicio no configurado o temporalmente indisponible.
- `CHATBOT_BAD_RESPONSE`: el proveedor no devolvió una respuesta válida.
- `VALIDATION_ERROR`: los datos enviados no cumplen el contrato.

No mostrar errores internos del proveedor. No pedir ni enviar datos personales o contraseñas.

## Pendiente

- Mostrar el Markdown de las respuestas (`react-markdown`, sin HTML crudo); hoy se ve como texto plano.
- Sugerencias sobre Campus, MITECO y roles.
- Ejecutar los [casos de prueba manuales](../../../../backend/src/modules/chatbot/casos-de-prueba.md) con una clave real.
