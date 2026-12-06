const mongoose = require('mongoose');

const movimientoSchema = new mongoose.Schema({
  uid: { type: String, required: true },
  fecha: { type: String, required: true },
  tipo: { type: String, enum: ['Ingreso', 'Gasto'], required: true },
  categoria: { type: String, required: true },
  descripcion: { type: String, default: '' },
  monto: { type: Number, required: true, min: 0 },
});

movimientoSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('Movimiento', movimientoSchema);
