const clientes = require("../models/clientes");

exports.listar = (req, res) => res.json(clientes);

exports.criar = (req, res) => {
  const novo = { id: clientes.length + 1, ...req.body };
  clientes.push(novo);
  res.status(201).json(novo);
};
