const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const movimientosRoutes = require('./routes/movimientos');
const categoriasRoutes = require('./routes/categorias');
const Categoria = require('./models/categoria');

const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL || process.env.MONGO_URI || 'mongodb://localhost:27017/controlgastos';


const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/movimientos', movimientosRoutes);
app.use('/api/categorias', categoriasRoutes);

const categoriasIniciales = [
  { nombre: 'Salario', tipo: 'Ingreso', color: '#2ecc71' },
  { nombre: 'Bono', tipo: 'Ingreso', color: '#27ae60' },
  { nombre: 'Inversión', tipo: 'Ingreso', color: '#1abc9c' },
  { nombre: 'Venta', tipo: 'Ingreso', color: '#16a085' },
  { nombre: 'Regalo', tipo: 'Ingreso', color: '#3498db' },
  { nombre: 'Otro ingreso', tipo: 'Ingreso', color: '#95a5a6' },
  { nombre: 'Alimentación', tipo: 'Gasto', color: '#e74c3c' },
  { nombre: 'Transporte', tipo: 'Gasto', color: '#e67e22' },
  { nombre: 'Vivienda', tipo: 'Gasto', color: '#9b59b6' },
  { nombre: 'Entretenimiento', tipo: 'Gasto', color: '#f39c12' },
  { nombre: 'Salud', tipo: 'Gasto', color: '#c0392b' },
  { nombre: 'Educación', tipo: 'Gasto', color: '#2980b9' },
  { nombre: 'Servicios', tipo: 'Gasto', color: '#7f8c8d' },
  { nombre: 'Otro gasto', tipo: 'Gasto', color: '#bdc3c7' },
];

async function iniciar() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log('Conectado a MongoDB');

    const total = await Categoria.countDocuments();
    if (total === 0) {
      await Categoria.insertMany(categoriasIniciales);
      console.log('Categorias iniciales creadas');
    }

    app.listen(PORT, () => {
      console.log(`API corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al conectar con MongoDB:', error.message);
    process.exit(1);
  }
}

iniciar();
