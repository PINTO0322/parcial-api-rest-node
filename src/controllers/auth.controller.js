const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config/jwt');
const users = require('../models/users.model');
const credenciales = require('../validaciones/credenciales');

async function login(req, res) {
  const correo = credenciales.normalizarCorreo(req.body?.correo);
  const password = req.body?.password;

  if (!credenciales.correoValido(correo) || !credenciales.passwordValido(password)) {
    return res.status(400).json({ mensaje: 'Ingresa un correo y una contraseña válidos' });
  }

  const usuario = await users.buscarPorCorreo(correo);
  if (!usuario || !(await bcrypt.compare(password, usuario.password_hash))) {
    return res.status(401).json({ mensaje: 'Credenciales incorrectas' });
  }

  if (usuario.estado !== 'activo') {
    return res.status(403).json({ mensaje: 'Usuario inactivo' });
  }

  const token = jwt.sign({ rol: usuario.rol }, config.secret, {
    algorithm: config.algorithm,
    issuer: config.issuer,
    subject: String(usuario.id),
    expiresIn: config.expiresIn
  });

  res.set('Cache-Control', 'no-store');
  res.json({ token, expiresIn: config.expiresIn, rol: usuario.rol });
}

module.exports = { login };
