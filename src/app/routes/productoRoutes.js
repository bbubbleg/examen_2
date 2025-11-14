const express = require('express');
const router = express.Router();

const {
  crearProducto,
  obtenerProductos
} = require('../controllers/productoController');

router.post('/productos', crearProducto);
router.get('/productos', obtenerProductos);

module.exports = router;
