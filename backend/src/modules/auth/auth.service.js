import crypto from 'node:crypto';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import otplib from 'otplib';
import QRCode from 'qrcode';
import { env } from '#infrastructure/config/env.js';
import { prisma } from '#infrastructure/database/prisma.js';
import { logger } from '#infrastructure/logger/logger.js';
import { sendMail } from '#infrastructure/mail/mailer.js';
import { decryptSecret, encryptSecret } from '#shared/crypto/secret-box.js';
import { AppError } from '#shared/errors/index.js';
import {
  buildAccountExistsMail,
  buildPasswordChangedMail,
  buildPasswordResetMail,
  buildVerificationMail,
} from './auth.mail.js';

const { authenticator } = otplib;
authenticator.options = { window: 1, step: 30 };

const SALT_ROUNDS = 10;
const DUMMY_PASSWORD_HASH =
  '$2b$10$lZM.Px.Um.GCpl5f9kp6j.VrLhsDxez4ios9sQV8s/YExyW50UTMa';
const VERIFICATION_TTL_MS = 24 * 60 * 60 * 1000;
const PASSWORD_RESET_TTL_MS = 60 * 60 * 1000;
const TWO_FACTOR_TOKEN_TTL = '5m';
const TOTP_ISSUER = 'Plataforma';

export const sanitizeUser = (user) => {
  const {
    passwordHash,
    totpSecret,
    emailVerificationTokenHash,
    emailVerificationExpires,
    passwordResetTokenHash,
    passwordResetExpires,
    tokenVersion,
    ...safeUser
  } = user;
  return safeUser;
};

const signToken = (user) =>
  jwt.sign(
    { sub: user.id, tipo: user.tipoUsuario, v: user.tokenVersion ?? 0 },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn },
  );

const signTwoFactorToken = (user) =>
  jwt.sign(
    { sub: user.id, purpose: '2fa', v: user.tokenVersion ?? 0 },
    env.jwtSecret,
    { expiresIn: TWO_FACTOR_TOKEN_TTL },
  );

const hashToken = (token) =>
  crypto.createHash('sha256').update(token).digest('hex');

const consumeTotpCode = async (user, code) => {
  let delta;
  try {
    delta = authenticator.checkDelta(code, decryptSecret(user.totpSecret));
  } catch (err) {
    logger.error('No se pudo descifrar o validar el secreto TOTP', err);
    return false;
  }

  if (delta === null) return false;

  const counter = Math.floor(Date.now() / 30_000) + delta;
  const { count } = await prisma.user.updateMany({
    where: {
      id: user.id,
      OR: [
        { totpLastCounter: null },
        { totpLastCounter: { lt: counter } },
      ],
    },
    data: { totpLastCounter: counter },
  });
  return count === 1;
};

const RECOVERY_CODE_COUNT = 10;
const RECOVERY_ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';
const TOTP_FORMAT = /^\d{6}$/;

const randomChunk = (length) =>
  Array.from(
    { length },
    () => RECOVERY_ALPHABET[crypto.randomInt(RECOVERY_ALPHABET.length)],
  ).join('');

const generateRecoveryCodes = () =>
  Array.from(
    { length: RECOVERY_CODE_COUNT },
    () => `${randomChunk(4)}-${randomChunk(4)}-${randomChunk(4)}`,
  );

const hashRecoveryCode = (code) =>
  hashToken(code.toLowerCase().replace(/[^a-z0-9]/g, ''));

const buildRecoveryCodeOps = (userId) => {
  const codes = generateRecoveryCodes();

  return {
    codes,
    ops: [
      prisma.recoveryCode.deleteMany({ where: { userId } }),
      prisma.recoveryCode.createMany({
        data: codes.map((code) => ({
          userId,
          codeHash: hashRecoveryCode(code),
        })),
      }),
    ],
  };
};

const verifySecondFactor = async (user, code) => {
  if (TOTP_FORMAT.test(code)) {
    return (await consumeTotpCode(user, code)) ? 'totp' : null;
  }

  const { count } = await prisma.recoveryCode.updateMany({
    where: {
      userId: user.id,
      codeHash: hashRecoveryCode(code),
      usedAt: null,
    },
    data: { usedAt: new Date() },
  });

  return count === 1 ? 'recovery' : null;
};

const assertPassword = async (user, password) => {
  const passwordOk = user.passwordHash
    ? await bcrypt.compare(password, user.passwordHash)
    : false;
  if (!passwordOk) {
    throw new AppError(400, 'INVALID_PASSWORD', 'Contraseña incorrecta');
  }
};

const assertReauthenticated = async (user, { password, code }) => {
  if (!user.twoFactorOn || !user.totpSecret) {
    throw new AppError(
      400,
      'TWO_FACTOR_NOT_ENABLED',
      'El 2FA no está activado',
    );
  }

  await assertPassword(user, password);

  if (!(await verifySecondFactor(user, code))) {
    throw new AppError(400, 'INVALID_TWO_FACTOR_CODE', 'Código incorrecto');
  }
};

const findUserOrFail = async (userId) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });

  if (!user) {
    throw new AppError(401, 'UNAUTHORIZED', 'Usuario no encontrado');
  }

  return user;
};

const sendMailInBackground = (user, mail, action) => {
  void Promise.resolve(sendMail({ to: user.email, ...mail })).catch((err) => {
    logger.error(
      `No se pudo ${action} al usuario ${user.id}: ${err.message}`,
    );
  });
};

const sendVerification = async (user) => {
  const token = crypto.randomBytes(32).toString('hex');

  await prisma.user.update({
    where: { id: user.id },
    data: {
      emailVerificationTokenHash: hashToken(token),
      emailVerificationExpires: new Date(Date.now() + VERIFICATION_TTL_MS),
    },
  });

  sendMailInBackground(user, buildVerificationMail(token), 'enviar la verificación');
};

const aliasInUse = () =>
  new AppError(409, 'USER_ALREADY_EXISTS', 'El alias ya está en uso');

const findAccountByEmail = (email) =>
  prisma.user.findUnique({
    where: { email },
    select: { id: true, email: true },
  });

const isAliasTaken = async (alias) => {
  const [user, reservation] = await Promise.all([
    prisma.user.findUnique({ where: { alias }, select: { id: true } }),
    prisma.aliasReservation.findUnique({ where: { alias } }),
  ]);
  return Boolean(user || reservation);
};

// El alias queda ocupado igual que con una cuenta nueva: si quedara libre, un
// segundo intento con ese alias revelaría que el email ya estaba registrado.
const reserveAlias = async (alias) => {
  try {
    await prisma.aliasReservation.create({ data: { alias } });
  } catch (err) {
    if (err.code === 'P2002') throw aliasInUse();
    throw err;
  }
};

const createPendingAccount = async (data) => {
  const token = crypto.randomBytes(32).toString('hex');
  const user = await prisma.user.create({
    data: {
      ...data,
      tipoUsuario: 'usuario_registrado',
      estado: 'pendiente_verificacion',
      emailVerificationTokenHash: hashToken(token),
      emailVerificationExpires: new Date(Date.now() + VERIFICATION_TTL_MS),
    },
  });

  sendMailInBackground(user, buildVerificationMail(token), 'enviar la verificación');
};

// El resultado no distingue si el email ya tenía cuenta (registro no enumerativo).
export const register = async ({
  alias,
  email,
  password,
  nombre,
  ciudad,
  pais,
  consentimientos,
}) => {
  if (await isAliasTaken(alias)) throw aliasInUse();

  // Se calcula siempre para que ambos casos tarden lo mismo.
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  let account = await findAccountByEmail(email);

  if (!account) {
    try {
      await createPendingAccount({
        alias,
        email,
        passwordHash,
        nombre,
        ciudad,
        pais: pais || undefined,
        consentimientos: {
          terminos: true,
          privacidad: true,
          comunicaciones: consentimientos.comunicaciones ?? false,
          fecha: new Date().toISOString(),
          versionPolitica: env.consentPolicyVersion,
        },
      });
      return;
    } catch (err) {
      if (err.code !== 'P2002') throw err;
      // Carrera de unicidad: hay que saber qué campo chocó.
      account = await findAccountByEmail(email);
      if (!account) throw aliasInUse();
    }
  }

  await reserveAlias(alias);
  sendMailInBackground(
    account,
    buildAccountExistsMail(),
    'enviar el aviso de registro repetido',
  );
};

export const login = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email } });
  const invalid = () =>
    new AppError(401, 'INVALID_CREDENTIALS', 'Email o contraseña incorrectos');

  const ok = await bcrypt.compare(
    password,
    user?.passwordHash ?? DUMMY_PASSWORD_HASH,
  );
  // Una cuenta sin verificar responde igual que unas credenciales erróneas: si no,
  // bastaría registrarse con un email ajeno y probar el login para saber si existía.
  if (!user || !user.passwordHash || !ok || !user.emailVerificado) {
    throw invalid();
  }

  if (user.estado !== 'activo') {
    throw new AppError(403, 'ACCOUNT_INACTIVE', 'La cuenta no está activa');
  }

  if (user.twoFactorOn) {
    return { twoFactorRequired: true, twoFactorToken: signTwoFactorToken(user) };
  }

  return { token: signToken(user), user: sanitizeUser(user) };
};

export const loginWithTwoFactor = async ({ twoFactorToken, code }) => {
  const invalidSession = () =>
    new AppError(
      401,
      'INVALID_TWO_FACTOR_TOKEN',
      'La verificación ha expirado o no es válida. Inicia sesión de nuevo',
    );

  let payload;
  try {
    payload = jwt.verify(twoFactorToken, env.jwtSecret, {
      algorithms: ['HS256'],
    });
  } catch {
    throw invalidSession();
  }

  if (
    typeof payload !== 'object' ||
    payload === null ||
    payload.purpose !== '2fa' ||
    typeof payload.sub !== 'string' ||
    typeof payload.v !== 'number'
  ) {
    throw invalidSession();
  }

  const user = await prisma.user.findUnique({ where: { id: payload.sub } });
  if (
    !user ||
    payload.v !== (user.tokenVersion ?? 0) ||
    user.estado !== 'activo' ||
    !user.twoFactorOn ||
    !user.totpSecret
  ) {
    throw invalidSession();
  }

  const method = await verifySecondFactor(user, code);
  if (!method) {
    throw new AppError(401, 'INVALID_TWO_FACTOR_CODE', 'Código incorrecto');
  }

  const result = { token: signToken(user), user: sanitizeUser(user) };

  if (method === 'recovery') {
    result.recoveryCodesRemaining = await prisma.recoveryCode.count({
      where: { userId: user.id, usedAt: null },
    });
  }

  return result;
};

export const getProfile = async (userId) => {
  const user = await findUserOrFail(userId);

  return sanitizeUser(user);
};

export const verifyEmail = async (token) => {
  const user = await prisma.user.findUnique({
    where: { emailVerificationTokenHash: hashToken(token) },
  });

  if (
    !user ||
    !user.emailVerificationExpires ||
    user.emailVerificationExpires < new Date()
  ) {
    throw new AppError(
      400,
      'INVALID_VERIFICATION_TOKEN',
      'El enlace de verificación es inválido o ha expirado',
    );
  }

  const verified = await prisma.user.update({
    where: { id: user.id },
    data: {
      emailVerificado: true,
      ...(user.estado === 'pendiente_verificacion' && { estado: 'activo' }),
      emailVerificationTokenHash: null,
      emailVerificationExpires: null,
    },
  });

  return sanitizeUser(verified);
};

const processResendVerification = async (email) => {
  const user = await prisma.user.findUnique({ where: { email } });

  if (user && !user.emailVerificado) {
    await sendVerification(user);
  }
};

export const resendVerification = (email) => {
  void processResendVerification(email).catch((err) => {
    logger.error(`No se pudo procesar la solicitud de verificación: ${err.message}`);
  });
};

export const setupTwoFactor = async (userId, password) => {
  const user = await findUserOrFail(userId);

  if (user.twoFactorOn) {
    throw new AppError(
      409,
      'TWO_FACTOR_ALREADY_ENABLED',
      'El 2FA ya está activado',
    );
  }

  await assertPassword(user, password);

  const secret = authenticator.generateSecret();

  await prisma.user.update({
    where: { id: userId },
    data: { totpSecret: encryptSecret(secret), totpLastCounter: null },
  });

  const otpauthUrl = authenticator.keyuri(user.email, TOTP_ISSUER, secret);
  const qrCode = await QRCode.toDataURL(otpauthUrl);

  return { secret, otpauthUrl, qrCode };
};

export const enableTwoFactor = async (userId, code) => {
  const user = await findUserOrFail(userId);

  if (user.twoFactorOn) {
    throw new AppError(
      409,
      'TWO_FACTOR_ALREADY_ENABLED',
      'El 2FA ya está activado',
    );
  }
  if (!user.totpSecret) {
    throw new AppError(
      400,
      'TWO_FACTOR_NOT_SETUP',
      'Primero inicia la configuración del 2FA',
    );
  }
  if (!(await consumeTotpCode(user, code))) {
    throw new AppError(400, 'INVALID_TWO_FACTOR_CODE', 'Código incorrecto');
  }

  const { codes, ops } = buildRecoveryCodeOps(userId);
  const [updated] = await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      // Revoca las sesiones abiertas sin segundo factor.
      data: { twoFactorOn: true, tokenVersion: { increment: 1 } },
    }),
    ...ops,
  ]);

  return {
    token: signToken(updated),
    user: sanitizeUser(updated),
    recoveryCodes: codes,
  };
};

export const disableTwoFactor = async (userId, credentials) => {
  const user = await findUserOrFail(userId);

  await assertReauthenticated(user, credentials);

  const [updated] = await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: { twoFactorOn: false, totpSecret: null, totpLastCounter: null },
    }),
    prisma.recoveryCode.deleteMany({ where: { userId } }),
  ]);

  return sanitizeUser(updated);
};

export const regenerateRecoveryCodes = async (userId, credentials) => {
  const user = await findUserOrFail(userId);

  await assertReauthenticated(user, credentials);

  const { codes, ops } = buildRecoveryCodeOps(userId);
  await prisma.$transaction(ops);

  return codes;
};

const processForgotPassword = async (email) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return;

  const token = crypto.randomBytes(32).toString('hex');

  await prisma.user.update({
    where: { id: user.id },
    data: {
      passwordResetTokenHash: hashToken(token),
      passwordResetExpires: new Date(Date.now() + PASSWORD_RESET_TTL_MS),
    },
  });

  sendMailInBackground(
    user,
    buildPasswordResetMail(token),
    'enviar el reset de contraseña',
  );
};

export const forgotPassword = (email) => {
  void processForgotPassword(email).catch((err) => {
    logger.error(`No se pudo procesar la solicitud de restablecimiento: ${err.message}`);
  });
};

export const resetPassword = async ({ token, password }) => {
  const tokenHash = hashToken(token);
  const invalid = () =>
    new AppError(400, 'INVALID_RESET_TOKEN', 'El enlace es inválido o ha expirado');

  const user = await prisma.user.findUnique({
    where: { passwordResetTokenHash: tokenHash },
  });
  if (!user) throw invalid();

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  const { count } = await prisma.user.updateMany({
    where: {
      passwordResetTokenHash: tokenHash,
      passwordResetExpires: { gt: new Date() },
    },
    data: {
      passwordHash,
      passwordResetTokenHash: null,
      passwordResetExpires: null,
      tokenVersion: { increment: 1 },
    },
  });

  if (count !== 1) throw invalid();

  sendMailInBackground(
    user,
    buildPasswordChangedMail(),
    'enviar el aviso de cambio de contraseña',
  );
};

export const logoutAll = async (userId) => {
  await prisma.user.update({
    where: { id: userId },
    data: { tokenVersion: { increment: 1 } },
  });
};

export const changePassword = async (userId, { currentPassword, newPassword }) => {
  const user = await findUserOrFail(userId);

  const currentOk = user.passwordHash
    ? await bcrypt.compare(currentPassword, user.passwordHash)
    : false;
  if (!currentOk) {
    throw new AppError(400, 'INVALID_PASSWORD', 'La contraseña actual es incorrecta');
  }

  if (currentPassword === newPassword) {
    throw new AppError(
      400,
      'SAME_PASSWORD',
      'La nueva contraseña debe ser distinta de la actual',
    );
  }

  const passwordHash = await bcrypt.hash(newPassword, SALT_ROUNDS);
  const updated = await prisma.user.update({
    where: { id: userId },
    data: {
      passwordHash,
      tokenVersion: { increment: 1 },
      passwordResetTokenHash: null,
      passwordResetExpires: null,
    },
  });

  sendMailInBackground(
    user,
    buildPasswordChangedMail(),
    'enviar el aviso de cambio de contraseña',
  );

  return { token: signToken(updated), user: sanitizeUser(updated) };
};