const bcrypt = require('bcryptjs');
const pool = require('../src/config/mysql');
const { registrarDemo } = require('../src/models/users.model');
const credenciales = require('../src/validaciones/credenciales');

async function crearUsuarioDemo() {
  const correo = credenciales.normalizarCorreo(process.env.DEMO_EMAIL);
  const password = process.env.DEMO_PASSWORD;

  if (!credenciales.correoValido(correo) ||
      !credenciales.passwordValido(password) || password.length < 12) {
    throw new Error('Configura DEMO_EMAIL y DEMO_PASSWORD (mínimo 12 caracteres y máximo 72 bytes).');
  }

  const passwordHash = await bcrypt.hash(password, 12);
  await registrarDemo(correo, passwordHash);
  console.log(`Usuario de prueba creado: ${correo}`);
}

crearUsuarioDemo()
  .catch((error) => {
    if (error.code === 'ER_DUP_ENTRY') {
      console.log('El usuario de prueba ya existe y conserva su contraseña y estado.');
      return;
    }
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
