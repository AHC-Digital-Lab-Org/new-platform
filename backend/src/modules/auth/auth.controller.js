import * as authService from './auth.service.js';
import { listCountries, searchCities } from './auth.locations.js';

export const locationsCountries = (_req, res) =>
  res.status(200).json({ countries: listCountries() });

export const locationsCities = (req, res) =>
  res
    .status(200)
    .json({ cities: searchCities(req.valid.query.country, req.valid.query.q) });

export const register = async (req, res) => {
  await authService.register(req.valid.body);

  return res.status(201).json({
    message: 'Revisa tu correo para continuar con el registro',
  });
};

export const login = async (req, res) => {
  const result = await authService.login(req.valid.body);

  return res.status(200).json(result);
};

export const me = async (req, res) => {
  const user = await authService.getProfile(req.auth.userId);

  return res.status(200).json({ user });
};

export const verifyEmail = async (req, res) => {
  const user = await authService.verifyEmail(req.valid.body.token);

  return res.status(200).json({ user });
};

export const resendVerification = async (req, res) => {
  authService.resendVerification(req.valid.body.email);

  return res.status(200).json({
    message: 'Si el email existe y no está verificado, recibirás un nuevo enlace',
  });
};

export const twoFactorSetup = async (req, res) => {
  const setup = await authService.setupTwoFactor(
    req.auth.userId,
    req.valid.body.password,
  );

  return res.status(200).json(setup);
};

export const twoFactorEnable = async (req, res) => {
  const { token, user, recoveryCodes } = await authService.enableTwoFactor(
    req.auth.userId,
    req.valid.body.code,
  );

  return res.status(200).json({ token, user, recoveryCodes });
};

export const twoFactorDisable = async (req, res) => {
  const user = await authService.disableTwoFactor(
    req.auth.userId,
    req.valid.body,
  );

  return res.status(200).json({ user });
};

export const twoFactorLogin = async (req, res) => {
  const result = await authService.loginWithTwoFactor(req.valid.body);

  return res.status(200).json(result);
};

export const twoFactorRecoveryCodes = async (req, res) => {
  const recoveryCodes = await authService.regenerateRecoveryCodes(
    req.auth.userId,
    req.valid.body,
  );

  return res.status(200).json({ recoveryCodes });
};

export const forgotPassword = async (req, res) => {
  await authService.forgotPassword(req.valid.body.email);

  return res.status(200).json({
    message: 'Si el email existe, recibirás un enlace para restablecer tu contraseña',
  });
};

export const resetPassword = async (req, res) => {
  await authService.resetPassword(req.valid.body);

  return res.status(200).json({ message: 'Contraseña actualizada' });
};

export const logoutAll = async (req, res) => {
  await authService.logoutAll(req.auth.userId);

  return res.status(200).json({
    message: 'Todas las sesiones han sido cerradas',
  });
};

export const changePassword = async (req, res) => {
  const { token, user } = await authService.changePassword(
    req.auth.userId,
    req.valid.body,
  );

  return res.status(200).json({ token, user });
};