const express = require('express');
const authRoutes = require('./routes/auth.routes');
const productsRoutes = require('./routes/products.routes');
const autenticar = require('./middleware/autenticar');

const app = express();

const json = express.json({ limit: '16kb' });

app.get('/api/health', (req, res) => {
  res.json({ mensaje: 'API en funcionamiento' });
});

app.use('/api/auth', json, authRoutes);
app.use('/api/products', autenticar, json, productsRoutes);

app.use((req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada' });
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);

  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ mensaje: 'El cuerpo debe ser JSON válido' });
  }
  if (error.type === 'entity.too.large') {
    return res.status(413).json({ mensaje: 'El cuerpo supera el tamaño permitido' });
  }

  console.error(error);
  res.status(500).json({ mensaje: 'Error interno del servidor' });
});

module.exports = app;
