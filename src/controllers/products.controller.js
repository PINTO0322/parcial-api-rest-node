const products = require('../models/products.model');

function validarId(req, res, next, valor) {
  const id = Number(valor);
  if (!/^\d+$/.test(valor) || !Number.isSafeInteger(id) || id < 1) {
    return res.status(400).json({ mensaje: 'El ID debe ser un entero positivo' });
  }
  req.idProducto = id;
  next();
}

function validarProducto(req, res, next) {
  const { nombre, precio, stock } = req.body || {};
  if (typeof nombre !== 'string' || nombre.includes('\0') ||
      nombre.trim().length < 1 || nombre.trim().length > 120 ||
      typeof precio !== 'number' || !/^\d+(\.\d{1,2})?$/.test(String(precio)) ||
      precio > 999999999.99 || !Number.isSafeInteger(stock) || stock < 0) {
    return res.status(400).json({
      mensaje: 'Envía un nombre de 1 a 120 caracteres, un precio no negativo con hasta 2 decimales y un stock entero no negativo'
    });
  }
  req.producto = { nombre: nombre.trim(), precioCentavos: Math.round(precio * 100), stock };
  next();
}

function noEncontrado(res) {
  return res.status(404).json({ mensaje: 'Producto no encontrado' });
}

function listar(req, res) {
  res.json(products.listar());
}

function consultar(req, res) {
  const producto = products.buscar(req.idProducto);
  return producto ? res.json(producto) : noEncontrado(res);
}

function crear(req, res) {
  const producto = products.crear(req.producto);
  res.location(`/api/products/${producto.id}`).status(201).json(producto);
}

function actualizar(req, res) {
  const producto = products.actualizar(req.idProducto, req.producto);
  return producto ? res.json(producto) : noEncontrado(res);
}

function eliminar(req, res) {
  if (!products.eliminar(req.idProducto)) return noEncontrado(res);
  res.status(204).end();
}

module.exports = { validarId, validarProducto, listar, consultar, crear, actualizar, eliminar };
