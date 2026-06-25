const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    image: { type: String, required: true },
    title: { type: String, required: true },
    desc: { type: String },
    tag: { type: String }
});

module.exports = mongoose.model('Portfolio', portfolioSchema);
