const pool = require('../config/mysql');

async function buscarPorCorreo(correo) {
  const [filas] = await pool.execute(
    `SELECT u.id, u.correo, u.password_hash, r.nombre AS rol, s.nombre AS estado
     FROM users AS u
     JOIN roles AS r ON r.id = u.rol_id
     JOIN status AS s ON s.id = u.status_id
     WHERE u.correo = ?`,
    [correo]
  );

  return filas[0];
}

async function registrarDemo(correo, passwordHash) {
  await pool.execute(
    `INSERT INTO users (correo, password_hash, rol_id, status_id)
     VALUES (?, ?, (SELECT id FROM roles WHERE nombre = 'usuario'),
             (SELECT id FROM status WHERE nombre = 'activo'))`,
    [correo, passwordHash]
  );
}

module.exports = { buscarPorCorreo, registrarDemo };
