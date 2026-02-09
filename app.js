const express = require('express');
const path = require('path');
require('dotenv').config();

const productoRoutes = require('./routes/productoRoutes');
const AlbumsService = require('./services/albumsService');
const notFoundHandler = require('./middlewares/notFoundHandler');

const app = express();
const PORT = process.env.PORT || 3000;
const albumsService = new AlbumsService();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/v1/productos', productoRoutes);

app.get('/api/v1/albums/csv', async (req, res, next) => {
  try {
    const result = await albumsService.fetchAndSaveAlbums();

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="albums_15.csv"');
    res.status(200).send(result.csvContent);
    
  } catch (error) {
    next(error);
  }
});

app.use(notFoundHandler);

app.use((error, req, res, next) => {
  console.error('Error:', error);
  const status = error.status || 500;
  const message = error.message || 'Error interno del servidor';
  
  if (status === 404) {
    return res.status(404).json({ error: message });
  }
  
  if (status === 400) {
    return res.status(400).json({ error: message });
  }
  
  res.status(500).json({ error: 'Error interno del servidor' });
});

module.exports = app;

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en puerto ${PORT}`);
    console.log(`API disponible en: http://localhost:${PORT}/api/v1`);
  });
}