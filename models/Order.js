const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    date: { type: Date, default: Date.now },
    status: { type: String, enum: ['Pendiente', 'Completado', 'Cancelado'], default: 'Pendiente' },
    details: { type: mongoose.Schema.Types.Mixed, required: true } // Mixed to support both cart and single orders
});

module.exports = mongoose.model('Order', orderSchema);
