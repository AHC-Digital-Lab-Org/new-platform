import { authText } from './locale.js';

export function formatWait(seconds) {
  if (seconds < 60) return `${seconds} s`;
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return remainingSeconds
    ? `${minutes} min ${remainingSeconds} s`
    : `${minutes} min`;
}

const localizedErrors = {
  ca: {
    TOO_MANY_REQUESTS: {
      retry: 'Massa intents. Torna-ho a provar d’aquí a {wait}.',
      wait: 'Massa intents. Espera una estona abans de tornar-ho a provar.',
    },
    INVALID_CREDENTIALS:
      'Correu electrònic o contrasenya incorrectes. Si t’acabes de registrar, comprova que has verificat el correu.',
    ACCOUNT_INACTIVE:
      'El teu compte no està actiu. Contacta amb suport si creus que és un error.',
    USER_ALREADY_EXISTS: 'L’àlies ja està en ús.',
    VALIDATION_ERROR: 'Revisa les dades del formulari.',
    INVALID_TWO_FACTOR_CODE:
      'Codi incorrecte. Fes servir el codi actual de l’app o un codi de recuperació que no hagis utilitzat.',
    INVALID_TWO_FACTOR_TOKEN:
      'La verificació en dos passos ha caducat. Torna a iniciar la sessió.',
    INVALID_PASSWORD: 'La contrasenya és incorrecta.',
    SAME_PASSWORD: 'La contrasenya nova ha de ser diferent de l’actual.',
  },
  en: {
    TOO_MANY_REQUESTS: {
      retry: 'Too many attempts. Try again in {wait}.',
      wait: 'Too many attempts. Please wait a moment before trying again.',
    },
    INVALID_CREDENTIALS:
      'Incorrect email or password. If you have just signed up, make sure you have verified your email.',
    ACCOUNT_INACTIVE:
      'Your account is inactive. Contact support if you think this is an error.',
    USER_ALREADY_EXISTS: 'The username is already in use.',
    VALIDATION_ERROR: 'Check the form details.',
    INVALID_TWO_FACTOR_CODE:
      'Incorrect code. Use the current code from your authenticator app or an unused recovery code.',
    INVALID_TWO_FACTOR_TOKEN:
      'Two-factor verification has expired. Please sign in again.',
    INVALID_PASSWORD: 'The password is incorrect.',
    SAME_PASSWORD: 'The new password must be different from the current one.',
  },
};

export function authErrorMessage(error, language = 'es') {
  if (!error) return '';

  const localized = localizedErrors[language]?.[error.code];
  if (localized) {
    if (typeof localized === 'string') return localized;
    return error.retryAfter
      ? localized.retry.replace('{wait}', formatWait(error.retryAfter))
      : localized.wait;
  }

  switch (error.code) {
    case 'TOO_MANY_REQUESTS':
      return error.retryAfter
        ? `Demasiados intentos. Vuelve a intentarlo en ${formatWait(error.retryAfter)}.`
        : 'Demasiados intentos. Espera un momento antes de volver a intentarlo.';
    case 'INVALID_CREDENTIALS':
      return 'Email o contraseña incorrectos. Si acabas de registrarte, comprueba que has verificado tu email.';
    case 'ACCOUNT_INACTIVE':
      return 'Tu cuenta no está activa. Contacta con soporte si crees que se trata de un error.';
    case 'USER_ALREADY_EXISTS':
      return 'El alias ya está en uso.';
    case 'VALIDATION_ERROR':
      return 'Revisa los datos del formulario.';
    case 'INVALID_TWO_FACTOR_CODE':
      return 'Código incorrecto. Usa el código actual de tu app o un código de recuperación que no hayas usado.';
    case 'INVALID_TWO_FACTOR_TOKEN':
      return 'La verificación en dos pasos ha caducado. Inicia sesión de nuevo.';
    default:
      return authText(error.message, language);
  }
}
