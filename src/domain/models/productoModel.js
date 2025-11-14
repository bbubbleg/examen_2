const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  precio: {
    type: Number,
    required: true,
    min: [0.01, 'El precio debe ser mayor que 0']
  },
  categoria: {
    type: String,
    default: null
  },
  stock: {
    type: Number,
    default: 10
  }
});

module.exports = mongoose.model('Producto', productoSchema);
