const config = require('../config');

const authMiddleware = (req, res, next) => {
  try {
    const apiKey = req.headers['x-api-key'];
    
    // Verificar API Key
    if (!apiKey) {
      return res.status(401).json({ error: 'Se requiere autenticación' });
    }

    // Validar 
    if (apiKey !== config.apiKey) {
      return res.status(401).json({ error: 'API Key inválida' });
    }

    req.auth = { type: 'api-key' };
    return next();

  } catch (error) {
    return res.status(500).json({
      error: true,
      message: 'Error en la autenticación',
      timestamp: new Date().toISOString()
    });
  }
};

module.exports = authMiddleware;
