const express = require('express');
const router = express.Router();
const { getProductos, createProducto } = require('../controllers/productosController');
const { authenticateToken } = require('../middleware/auth');
const { validateProducto } = require('../middleware/validation');

router.get('/', authenticateToken, getProductos);
router.post('/', authenticateToken, validateProducto, createProducto);

module.exports = router;