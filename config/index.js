require('dotenv').config();

module.exports = {
  // Configuración del svr
  port: process.env.PORT || 3000,
  host: process.env.HOST || 'localhost',
  
  // Configuración de auth
  apiKey: process.env.API_KEY || (() => {
    throw new Error('API_KEY es requerida en las variables de entorno');
  })(),
  
  // Configuración de db
  dbProvider: process.env.DB_PROVIDER || 'json',
  
  // Rutas de archivos
  databasePath: './database/database.json',
  csvPath: './database/albums_15.csv'
};