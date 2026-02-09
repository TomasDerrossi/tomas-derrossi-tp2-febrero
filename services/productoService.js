const config = require('../config');
const ProductoRepositoryJson = require('../repository/productoRepositoryJson');
const { productoSchema, productoUpdateSchema, stockIncrementSchema } = require('../models/producto');

class ProductoService {
  constructor() {
    this.repository = new ProductoRepositoryJson();
  }

  async getAllProductos() {
    return await this.repository.findAll();
  }

  async getProductoById(id) {
    const producto = await this.repository.findById(id);
    return producto;
  }

  async createProducto(productoData) {
    const { error, value } = productoSchema.validate(productoData);
    if (error) {
      const validationError = new Error(error.details[0].message);
      validationError.status = 400;
      throw validationError;
    }

    return await this.repository.create(value);
  }

  async updateProducto(id, updateData) {
    // Validar que existe
    const existingProduct = await this.repository.findById(id);
    if (!existingProduct) {
      return null;
    }

    // Validar datos
    const { error, value } = productoUpdateSchema.validate(updateData);
    if (error) {
      const validationError = new Error(error.details[0].message);
      validationError.status = 400;
      throw validationError;
    }

    return await this.repository.update(id, value);
  }

  async deleteProducto(id) {
    const result = await this.repository.delete(id);
    return result;
  }

  async updateStock(id, incrementData) {
    // Validar que existe
    const existingProduct = await this.repository.findById(id);
    if (!existingProduct) {
      const error = new Error('Producto no encontrado');
      error.status = 404;
      throw error;
    }

    // Validar incremento
    const { error, value } = stockIncrementSchema.validate(incrementData);
    if (error) {
      const validationError = new Error(error.details[0].message);
      validationError.status = 400;
      throw validationError;
    }

    return await this.repository.incrementStock(id, value.increment);
  }
}

module.exports = ProductoService;