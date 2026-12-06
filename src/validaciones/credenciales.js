function normalizarCorreo(correo) {
  return typeof correo === 'string' ? correo.trim().toLowerCase() : '';
}

function correoValido(correo) {
  return correo.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}

function passwordValido(password) {
  return typeof password === 'string' && password.length > 0 &&
    Buffer.byteLength(password, 'utf8') <= 72;
}

module.exports = { normalizarCorreo, correoValido, passwordValido };
