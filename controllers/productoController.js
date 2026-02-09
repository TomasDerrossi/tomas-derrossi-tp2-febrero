const ProductoService = require('../services/productoService');

class ProductoController {
  constructor() {
    this.productoService = new ProductoService();
  }

  // GET /api/v1/productos
  getAllProductos = async (req, res, next) => {
    try {
      const productos = await this.productoService.getAllProductos();
      res.status(200).json(productos);
    } catch (error) {
      next(error);
    }
  };

  // GET /api/v1/productos/:id
  getProductoById = async (req, res, next) => {
    try {
      const { id } = req.params;
      const producto = await this.productoService.getProductoById(id);
      
      if (!producto) {
        return res.status(404).json({ error: 'Producto no encontrado' });
      }
      
      res.status(200).json(producto);
    } catch (error) {
      next(error);
    }
  };

  // POST /api/v1/productos
  createProducto = async (req, res, next) => {
    try {
      const producto = await this.productoService.createProducto(req.body);
      res.status(201).json(producto);
    } catch (error) {
      next(error);
    }
  };

  // PUT /api/v1/productos/:id
  updateProducto = async (req, res, next) => {
    try {
      const { id } = req.params;
      const producto = await this.productoService.updateProducto(id, req.body);
      
      if (!producto) {
        return res.status(404).json({ error: 'Producto no encontrado' });
      }
      
      res.status(200).json(producto);
    } catch (error) {
      next(error);
    }
  };

  // DELETE /api/v1/productos/:id
  deleteProducto = async (req, res, next) => {
    try {
      const { id } = req.params;
      const result = await this.productoService.deleteProducto(id);
      
      if (!result) {
        return res.status(404).json({ error: 'Producto no encontrado' });
      }
      
      res.status(200).end();
    } catch (error) {
      next(error);
    }
  };

  // POST /api/v1/productos/:id/stock
  updateStock = async (req, res, next) => {
    try {
      const { id } = req.params;
      const producto = await this.productoService.updateStock(id, req.body);
      
      res.status(200).json({
        success: true,
        message: 'Stock actualizado exitosamente',
        data: producto,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      next(error);
    }
  };
}

module.exports = ProductoController;