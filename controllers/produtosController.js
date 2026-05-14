const produtos = require("../models/produtos");

exports.listar = (req, res) => res.json(produtos);

exports.criar = (req, res) => {
  const novo = { id: produtos.length + 1, ...req.body };
  produtos.push(novo);
  res.status(201).json(novo);
};
