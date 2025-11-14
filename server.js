require('dotenv').config();
const express = require('express');
const connectDB = require('./src/infrastructure/database');

const productoRoutes = require('./src/app/routes/productoRoutes');
const app = express();

// Middlewares
app.use(express.json());

// DB
connectDB();

// Rutas
app.use('/', productoRoutes);

// Servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
