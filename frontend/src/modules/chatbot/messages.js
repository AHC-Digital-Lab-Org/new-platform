// Textos propios del chat. Los errores se eligen por código: nunca se muestra err.message.
const messages = {
  es: {
    newConversation: 'Nueva conversación',
    privacy:
      'Tus mensajes se procesan con un servicio externo de inteligencia artificial. No compartas datos personales ni contraseñas.',
    wait: 'Podrás volver a preguntar en unos {minutes} min.',
    errors: {
      CHATBOT_BUSY:
        'Hay muchas consultas en este momento. Inténtalo de nuevo en unos instantes.',
      CHATBOT_UNAVAILABLE:
        'El asistente no está disponible en este momento. Inténtalo más tarde.',
      CHATBOT_BAD_RESPONSE:
        'No se ha recibido una respuesta válida. Inténtalo de nuevo.',
      TOO_MANY_REQUESTS:
        'Has hecho demasiadas consultas seguidas. Espera un poco antes de volver a preguntar.',
      VALIDATION_ERROR:
        'No se ha podido procesar el mensaje. Prueba con una nueva conversación.',
      NETWORK_ERROR:
        'No se pudo conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.',
      DEFAULT: 'No se pudo enviar el mensaje. Inténtalo de nuevo.',
    },
  },
  ca: {
    newConversation: 'Conversa nova',
    privacy:
      'Els teus missatges es processen amb un servei extern d’intel·ligència artificial. No comparteixis dades personals ni contrasenyes.',
    wait: 'Podràs tornar a preguntar d’aquí a uns {minutes} min.',
    errors: {
      CHATBOT_BUSY:
        'Hi ha moltes consultes en aquest moment. Torna-ho a provar d’aquí a uns instants.',
      CHATBOT_UNAVAILABLE:
        'L’assistent no està disponible en aquest moment. Torna-ho a provar més tard.',
      CHATBOT_BAD_RESPONSE:
        'No s’ha rebut cap resposta vàlida. Torna-ho a provar.',
      TOO_MANY_REQUESTS:
        'Has fet massa consultes seguides. Espera una mica abans de tornar a preguntar.',
      VALIDATION_ERROR:
        'No s’ha pogut processar el missatge. Prova amb una conversa nova.',
      NETWORK_ERROR:
        'No s’ha pogut connectar amb el servidor. Revisa la connexió i torna-ho a provar.',
      DEFAULT: 'No s’ha pogut enviar el missatge. Torna-ho a provar.',
    },
  },
  en: {
    newConversation: 'New conversation',
    privacy:
      'Your messages are processed by an external artificial intelligence service. Do not share personal data or passwords.',
    wait: 'You can ask again in about {minutes} min.',
    errors: {
      CHATBOT_BUSY:
        'There are a lot of requests right now. Please try again in a moment.',
      CHATBOT_UNAVAILABLE:
        'The assistant is not available right now. Please try again later.',
      CHATBOT_BAD_RESPONSE:
        'No valid answer was received. Please try again.',
      TOO_MANY_REQUESTS:
        'You have sent too many questions in a row. Wait a little before asking again.',
      VALIDATION_ERROR:
        'The message could not be processed. Try starting a new conversation.',
      NETWORK_ERROR:
        'Could not connect to the server. Check your connection and try again.',
      DEFAULT: 'The message could not be sent. Please try again.',
    },
  },
};

export const chatText = (language) => messages[language] ?? messages.es;

export const errorText = (language, { code, retryAfter }) => {
  const text = chatText(language);
  const base = text.errors[code] ?? text.errors.DEFAULT;
  if (code !== 'TOO_MANY_REQUESTS' || !retryAfter) return base;
  return `${base} ${text.wait.replace('{minutes}', Math.ceil(retryAfter / 60))}`;
};
