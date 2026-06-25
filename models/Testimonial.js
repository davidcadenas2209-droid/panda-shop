const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    role: { type: String, required: true },
    text: { type: String, required: true },
    stars: { type: Number, required: true, min: 1, max: 5 },
    initial: { type: String },
    color: { type: String },
    status: { type: String, enum: ['pending', 'approved'], default: 'pending' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Testimonial', testimonialSchema);
