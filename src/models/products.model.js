const db = require('../config/sqlite');

const columnas = 'id, nombre, precio_centavos / 100.0 AS precio, stock';
const listar = db.prepare(`SELECT ${columnas} FROM products ORDER BY id`);
const buscar = db.prepare(`SELECT ${columnas} FROM products WHERE id = ?`);
const crear = db.prepare(`
  INSERT INTO products (nombre, precio_centavos, stock)
  VALUES (?, ?, ?)
  RETURNING ${columnas}
`);
const actualizar = db.prepare(`
  UPDATE products SET nombre = ?, precio_centavos = ?, stock = ? WHERE id = ?
  RETURNING ${columnas}
`);
const eliminar = db.prepare('DELETE FROM products WHERE id = ?');

module.exports = {
  listar: () => listar.all(),
  buscar: (id) => buscar.get(id),
  crear: ({ nombre, precioCentavos, stock }) => crear.get(nombre, precioCentavos, stock),
  actualizar: (id, { nombre, precioCentavos, stock }) =>
    actualizar.get(nombre, precioCentavos, stock, id),
  eliminar: (id) => eliminar.run(id).changes > 0
};
