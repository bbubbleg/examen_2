const Producto = require('../../domain/models/productoModel');

// POST: Crear producto
exports.crearProducto = async (req, res) => {
  try {
    const producto = new Producto(req.body);
    const guardado = await producto.save();

    res.status(201).json({
      mensaje: 'Producto creado correctamente',
      data: guardado
    });
  } catch (error) {
    res.status(400).json({
      mensaje: 'Error al crear producto',
      error: error.message
    });
  }
};

// GET: Listar productos
exports.obtenerProductos = async (req, res) => {
  try {
    const productos = await Producto.find();
    res.json(productos);
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al obtener productos',
      error: error.message
    });
  }
};
