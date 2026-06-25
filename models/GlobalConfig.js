const mongoose = require('mongoose');

// We'll use a single document for all global config
const globalConfigSchema = new mongoose.Schema({
    singletonId: { type: String, default: 'config', unique: true },
    admin: {
        username: { type: String, default: 'PandaCEO' },
        password: { type: String, default: 'luna2020' }
    },
    homepage: { type: mongoose.Schema.Types.Mixed, default: {} },
    categories: { type: [String], default: ["Camisetas", "Suéter", "Gorras", "Tazas", "Bolsos"] },
    seo: {
        title: { type: String, default: "Panda Shop" },
        description: { type: String, default: "Hacemos tus ideas realidad" }
    }
});

module.exports = mongoose.model('GlobalConfig', globalConfigSchema);
