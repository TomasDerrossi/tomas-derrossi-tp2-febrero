const fs = require('fs').promises;
const path = require('path');
const config = require('../config');

class ProductoRepositoryJson {
  constructor() {
    this.filePath = path.resolve(config.databasePath);
  }

  async _readData() {
    try {
      const data = await fs.readFile(this.filePath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      // Vacio si no existe el archivo
      return { productos: [] };
    }
  }

  async _writeData(data) {
    try {
      await fs.writeFile(this.filePath, JSON.stringify(data, null, 2), 'utf8');
    } catch (error) {
      console.error('Error escribiendo archivo JSON:', error);
      throw error;
    }
  }

  async findAll() {
    const data = await this._readData();
    return data.productos || [];
  }

  async findById(id) {
    const data = await this._readData();
    const productos = data.productos || [];
    return productos.find(p => p.id == id) || null;
  }

  async create(producto) {
    const data = await this._readData();
    if (!data.productos) data.productos = [];
    
    // Generar ID
    const maxId = data.productos.length > 0 ? Math.max(...data.productos.map(p => p.id)) : 0;
    const newProducto = {
      id: maxId + 1,
      ...producto
    };
    
    data.productos.push(newProducto);
    await this._writeData(data);
    
    return newProducto;
  }

  async update(id, producto) {
    const data = await this._readData();
    if (!data.productos) data.productos = [];
    
    const index = data.productos.findIndex(p => p.id == id);
    if (index === -1) {
      return null;
    }
    
    data.productos[index] = {
      ...data.productos[index],
      ...producto,
      id: parseInt(id)
    };
    
    await this._writeData(data);
    return data.productos[index];
  }

  async delete(id) {
    const data = await this._readData();
    if (!data.productos) data.productos = [];
    
    const index = data.productos.findIndex(p => p.id == id);
    if (index === -1) {
      return false;
    }
    
    data.productos.splice(index, 1);
    await this._writeData(data);
    return true;
  }

  async updateStock(id, stockAmount) {
    const data = await this._readData();
    if (!data.productos) data.productos = [];
    
    const index = data.productos.findIndex(p => p.id == id);
    if (index === -1) {
      return null;
    }
    
    data.productos[index].stockAmount = stockAmount;
    await this._writeData(data);
    return data.productos[index];
  }
}

module.exports = ProductoRepositoryJson;