const axios = require('axios');
const fs = require('fs').promises;
const path = require('path');
const config = require('../config');

class AlbumsService {
  async fetchAndSaveAlbums() {
    try {
      // Obtener datos Api
      const response = await axios.get('https://jsonplaceholder.typicode.com/albums');
      
      // Primeros 15 elementos
      const albums = response.data.slice(0, 15);
      
      // CSV
      const csvContent = this.convertToCSV(albums);
      
      // Guardar archivo
      const csvPath = path.resolve(config.csvPath);
      await fs.writeFile(csvPath, csvContent, 'utf8');
      
      return {
        success: true,
        message: 'Albums guardados correctamente',
        filePath: csvPath,
        recordCount: albums.length,
        csvContent: csvContent
      };
      
    } catch (error) {
      console.error('Error al obtener albums:', error);
      throw new Error(`Error al procesar albums: ${error.message}`);
    }
  }

  convertToCSV(albums) {
    const headers = ['userId', 'id', 'title'];
    let csvContent = headers.join(',') + '\n';
    albums.forEach(album => {
      const row = [
        album.userId,
        album.id,
        `"${album.title.replace(/"/g, '""')}"` 
      ];
      csvContent += row.join(',') + '\n';
    });
    
    return csvContent;
  }
}

module.exports = AlbumsService;