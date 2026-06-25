require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const Product = require('./models/Product');
const Order = require('./models/Order');
const GlobalConfig = require('./models/GlobalConfig');
const Portfolio = require('./models/Portfolio');
const Coupon = require('./models/Coupon');
const Testimonial = require('./models/Testimonial');

const DB_FILE = path.join(__dirname, 'database.json');

async function migrate() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pandashop');
        console.log('MongoDB Connected.');

        if (!fs.existsSync(DB_FILE)) {
            console.log('database.json not found. Nothing to migrate.');
            process.exit(0);
        }

        console.log('Reading database.json...');
        const data = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));

        console.log('Clearing existing MongoDB collections...');
        await Product.deleteMany({});
        await Order.deleteMany({});
        await GlobalConfig.deleteMany({});
        await Portfolio.deleteMany({});
        await Coupon.deleteMany({});
        await Testimonial.deleteMany({});

        console.log('Migrating Products...');
        if (data.products && data.products.length > 0) {
            await Product.insertMany(data.products);
        }

        console.log('Migrating Orders...');
        if (data.orders && data.orders.length > 0) {
            await Order.insertMany(data.orders);
        }

        console.log('Migrating Coupons...');
        if (data.coupons && data.coupons.length > 0) {
            await Coupon.insertMany(data.coupons);
        }

        console.log('Migrating Portfolio...');
        if (data.portfolio && data.portfolio.length > 0) {
            await Portfolio.insertMany(data.portfolio);
        }

        console.log('Migrating Testimonials...');
        let allTestimonials = [];
        if (data.homepage && data.homepage.testimonials) {
            data.homepage.testimonials.forEach(t => {
                allTestimonials.push({ ...t, status: 'approved' });
            });
        }
        if (data.pendingTestimonials) {
            data.pendingTestimonials.forEach(t => {
                allTestimonials.push({ ...t, status: 'pending' });
            });
        }
        if (allTestimonials.length > 0) {
            await Testimonial.insertMany(allTestimonials);
        }

        console.log('Migrating Global Config...');
        const config = new GlobalConfig({
            singletonId: 'config',
            admin: data.admin || { username: 'PandaCEO', password: 'luna2020' },
            homepage: data.homepage || {},
            categories: data.categories || ["Camisetas", "Suéter", "Gorras", "Tazas", "Bolsos"],
            seo: data.seo || { title: "Panda Shop", description: "Hacemos tus ideas realidad" }
        });
        
        // Remove the testimonials from homepage config as they are now in a separate collection
        if (config.homepage.testimonials) {
            delete config.homepage.testimonials;
        }
        
        await config.save();

        console.log('Migration completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Migration failed:', error);
        process.exit(1);
    }
}

migrate();
