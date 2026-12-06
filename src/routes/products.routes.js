const { Router } = require('express');
const products = require('../controllers/products.controller');

const router = Router();

router.param('id', products.validarId);

router.get('/', products.listar);
router.get('/:id', products.consultar);
router.post('/', products.validarProducto, products.crear);
router.put('/:id', products.validarProducto, products.actualizar);
router.delete('/:id', products.eliminar);

module.exports = router;
