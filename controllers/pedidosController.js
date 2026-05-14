const pedidos = require("../models/pedidos");

exports.listar = (req, res) => res.json(pedidos);

exports.criar = (req, res) => {
  const novo = { id: pedidos.length + 1, ...req.body };
  pedidos.push(novo);
  res.status(201).json(novo);
};
