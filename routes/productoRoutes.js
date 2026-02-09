const express = require('express');
const ProductoController = require('../controllers/productoController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();
const productoController = new ProductoController();

router.get('/', productoController.getAllProductos);
router.get('/:id', productoController.getProductoById);
router.post('/', productoController.createProducto);

// Api Key requerida
router.put('/:id', authMiddleware, productoController.updateProducto);
router.delete('/:id', authMiddleware, productoController.deleteProducto);

module.exports = router;