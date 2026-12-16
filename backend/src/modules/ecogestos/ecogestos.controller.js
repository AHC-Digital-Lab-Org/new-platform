import * as service from './ecogestos.service.js';

export const listCategorias = async (req, res) => {
  res.json(await service.listCategorias(req.valid.query.lang));
};

export const list = async (req, res) => {
  res.json(await service.listGestos(req.valid.query));
};

export const getByCodigo = async (req, res) => {
  res.json(await service.getGesto(req.valid.params.codigo, req.valid.query.lang));
};

export const getPlan = async (req, res) => {
  res.json(await service.getPlan(req.auth.userId, req.valid.query.lang));
};

export const addPlanItem = async (req, res) => {
  const { body, query } = req.valid;
  res.status(201).json(await service.addPlanItem(req.auth.userId, body.codigo, query.lang));
};

export const updatePlanItem = async (req, res) => {
  const { params, body, query } = req.valid;
  res.json(await service.updatePlanItem(req.auth.userId, params.codigo, body.estado, query.lang));
};

export const removePlanItem = async (req, res) => {
  await service.removePlanItem(req.auth.userId, req.valid.params.codigo);
  res.status(204).end();
};
