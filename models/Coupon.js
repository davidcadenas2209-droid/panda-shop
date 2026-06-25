const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    code: { type: String, required: true, unique: true },
    discount: { type: Number, required: true },
    active: { type: Boolean, default: true }
});

module.exports = mongoose.model('Coupon', couponSchema);
