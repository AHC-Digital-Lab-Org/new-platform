import * as service from './ecogestos.service.js';

export const listCategorias = async (_req, res) => {
  res.json(await service.listCategorias());
};

export const list = async (req, res) => {
  res.json(await service.listGestos(req.valid.query));
};

export const getByCodigo = async (req, res) => {
  res.json(await service.getGesto(req.valid.params.codigo));
};

export const getPlan = async (req, res) => {
  res.json(await service.getPlan(req.auth.userId));
};

export const addPlanItem = async (req, res) => {
  res.status(201).json(await service.addPlanItem(req.auth.userId, req.valid.body.codigo));
};

export const updatePlanItem = async (req, res) => {
  const { params, body } = req.valid;
  res.json(await service.updatePlanItem(req.auth.userId, params.codigo, body.estado));
};

export const removePlanItem = async (req, res) => {
  await service.removePlanItem(req.auth.userId, req.valid.params.codigo);
  res.status(204).end();
};
