const jwt = require('jsonwebtoken');
const config = require('../config/jwt');

function autenticar(req, res, next) {
  const bearer = /^Bearer ([^\s]+)$/i.exec(req.get('Authorization') || '');

  if (!bearer) {
    res.set('WWW-Authenticate', 'Bearer');
    return res.status(401).json({ mensaje: 'Envía un token Bearer' });
  }

  try {
    req.usuario = jwt.verify(bearer[1], config.secret, {
      algorithms: [config.algorithm],
      issuer: config.issuer,
      maxAge: config.expiresIn
    });
  } catch (error) {
    res.set('WWW-Authenticate', 'Bearer error="invalid_token"');
    const mensaje = error.name === 'TokenExpiredError' ? 'Token expirado' : 'Token inválido';
    return res.status(401).json({ mensaje });
  }

  next();
}

module.exports = autenticar;
