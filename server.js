const express = require('express');
const multer = require('multer');
const path = require('path');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const mongoose = require('mongoose');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('cloudinary').v2;
require('dotenv').config();

// Initialize Express
const app = express();
const PORT = process.env.PORT || 3000;
const SECRET_KEY = process.env.SECRET_KEY || 'PandaShopSecretToken123';

// Models
const Product = require('./models/Product');
const Order = require('./models/Order');
const GlobalConfig = require('./models/GlobalConfig');
const Portfolio = require('./models/Portfolio');
const Coupon = require('./models/Coupon');
const Testimonial = require('./models/Testimonial');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pandashop').then(() => {
    console.log('MongoDB Connected Successfully');
    initDB(); // Ensure default global config exists
}).catch(err => {
    console.error('MongoDB Connection Error:', err);
});

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Configure Multer Storage with Cloudinary
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'pandashop_uploads',
        allowed_formats: ['jpg', 'png', 'jpeg', 'webp'],
    },
});

const upload = multer({ storage: storage });

// Setup Nodemailer (Test Account for simplicity, should use real config in production)
let transporter;
nodemailer.createTestAccount((err, account) => {
    if (err) {
        console.error('Failed to create a testing account. ' + err.message);
        return;
    }
    transporter = nodemailer.createTransport({
        host: account.smtp.host,
        port: account.smtp.port,
        secure: account.smtp.secure,
        auth: {
            user: account.user,
            pass: account.pass
        }
    });
});

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '')));

// Global cache headers for API
app.use('/api', (req, res, next) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    next();
});

// Initialize DB with default config if not exists
async function initDB() {
    let config = await GlobalConfig.findOne({ singletonId: 'config' });
    if (!config) {
        config = new GlobalConfig({
            singletonId: 'config',
            homepage: {
                hero: { title: "Llevamos tus ideas más allá", subtitle: "Transformamos tu creatividad en realidad. Personaliza camisetas, suéteres y tazas con diseños únicos y calidad premium. Destaca en la calle con tu propio estilo urbano.", ctaText: "Pide el tuyo al DM/WhatsApp", ctaUrl: "https://wa.me/584129796502" },
                social: { title: "Únete a la Cultura", subtitle: "Descubre nuestros últimos trabajos, detrás de escena y promociones exclusivas.", instagramHandle: "@pandashopetg", instagramUrl: "https://instagram.com/pandashopetg" },
                featuredCategories: {
                    title: "Nuestros Lienzos",
                    categories: [
                        { title: "Camisetas", link: "tienda.html?cat=Camisetas", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqnc-PxN5GObbk0Rz80fFDZkhp62VUWsmNqI7mfy0AT5edR4ecPtWZdj99CHnTJvBnniOOzdlnrm3DI47V127kbxpxGdKLgCdXgSDv8bAbQiM8-O63k39E1hPCpGS9QZi-zadRf6ZZirDXevC2yDKmZJoSO7wkoJKfAwROymzxtwe8Y6ltM_Jqpzq7fgP0_gxyIwJRDTl-vyMPpCXs-3zDa0obwWLWvmMjAquSWme9OKGhxCwFC09tQGvy7OEt5csz-EJloAIoaF4" },
                        { title: "Suéteres", link: "tienda.html?cat=Suéter", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDygbvdGns6R9uxlUdJEzSeNRzK4IXwtoI-njTSVZsOn_EQbhdi5c5REBgSS8G6kIfU3eYb3oAxyksnDvzefJ-wHWFDDwq9lbSsx6py3FTvVOib9kUu4tJZ1DaqKpgXsqS4JlmzPpghZaV4Pi4q1NI1wBae1PboWHP3elh2vyVVzhyk8MNZSzZU_rs_g8yX54u7Ibz3X7gqraL6HdRYxNZrI-qhfjCzCA0ZMfTv3G5hQC2k0zKQDKCNZp3MPmRYQjub7ELFB_iaSTw" },
                        { title: "Gorras", link: "tienda.html?cat=Gorras", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC3p5y6TXTuEwDAvlvS9gFMmrSC4ulj3zL4roVWVxQj8wcAZXN6o_x72cE68Cf7GwSDkiU4BrOxyKYhL3MXsQwnRTkJiB2c1uj9hI5661Nl5MUaUy7wJs6rYfU2QXA66yFTz9wNmvz7Pe-8U79bQJfKSH8PRS3-h_vq3YLcoLBzlGHltQeYQo8FyviMyZLP4PpKvnDvd8gk2NJIU3931r2arMKlMn-menIY6P1r153AvgEiC_6vmbw4J26wPwU9JB9c15rupdcJGHU" },
                        { title: "Tazas", link: "tienda.html?cat=Tazas", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBvlxlJ71JEAV4gOwYxH5OqYBdQYI6rIqMcEQ_TI8ssyolxtbBvXSMeJrLMdgwEUiEnG8sLRHyhz4Bh7CSW65nOeAE0IjbU1DfgahqV8P8f_zQXhH32tbzlAQJCy7NBi4YFTLTI-BWUS2EK6v2I8anmLjwLqO0O1WusBAZOoFI3x7txKPHKEfszTfxi_CujGHWADr9xOfqP3tcV3-5EFGnbpIKUVe2F1ERWKGuHHmdXPH5nWtRTrSmv_m83QAcNOJllUp5hfHPR1w" }
                    ]
                },
                creativeProcess: {
                    title: "El Proceso Creativo",
                    subtitle: "De la idea a la calle en tres simples pasos. Sin complicaciones, pura creatividad.",
                    steps: [
                        { title: "Eliges tu producto", description: "Explora nuestro catálogo y selecciona el lienzo perfecto: hoodie, tee, gorra o taza." },
                        { title: "Envías tu diseño o idea", description: "Mándanos tu arte, logo o cuéntanos qué tienes en mente. Nuestro equipo te asesora." },
                        { title: "Lo materializamos para ti", description: "Producimos tu pieza con calidad premium y la enviamos lista para estrenar." }
                    ]
                }
            }
        });
        await config.save();
    }
}

// Middleware to verify token
const verifyToken = (req, res, next) => {
    const bearerHeader = req.headers['authorization'];
    if (typeof bearerHeader !== 'undefined') {
        const token = bearerHeader.split(' ')[1];
        jwt.verify(token, SECRET_KEY, (err, authData) => {
            if (err) {
                res.status(403).json({ success: false, message: 'Token inválido' });
            } else {
                req.authData = authData;
                next();
            }
        });
    } else {
        res.status(403).json({ success: false, message: 'No se proporcionó token' });
    }
};

// --- API ROUTES ---

// 1. Login
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const config = await GlobalConfig.findOne({ singletonId: 'config' });
        
        if (config && username === config.admin.username && password === config.admin.password) {
            const token = jwt.sign({ user: username }, SECRET_KEY, { expiresIn: '24h' });
            res.json({ success: true, token });
        } else {
            res.status(401).json({ success: false, message: 'Credenciales inválidas' });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// 2. Get all products (Public)
app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.json(products);
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// 3. Add new product (Protected)
app.post('/api/products', verifyToken, upload.fields([{ name: 'image1', maxCount: 1 }, { name: 'image2', maxCount: 1 }, { name: 'image3', maxCount: 1 }]), async (req, res) => {
    try {
        let images = [];
        if (req.files) {
            if (req.files['image1']) images.push(req.files['image1'][0].path);
            if (req.files['image2']) images.push(req.files['image2'][0].path);
            if (req.files['image3']) images.push(req.files['image3'][0].path);
        }
        
        if (images.length === 0 && req.body.imageUrl) {
            images.push(req.body.imageUrl);
        }

        const defaultImage = 'https://via.placeholder.com/400x500';
        if (images.length === 0) images.push(defaultImage);
        
        const newProduct = new Product({
            id: 'prod_' + Date.now(),
            name: req.body.name,
            category: req.body.category,
            price: parseFloat(req.body.price),
            description: req.body.description,
            colors: req.body.colors ? req.body.colors.split(',').map(c => c.trim()).filter(c => c) : [],
            image: images[0],
            images: images,
            badge: req.body.badge || ''
        });
        
        await newProduct.save();
        res.json({ success: true, product: newProduct });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// 4. Update existing product (Protected)
app.put('/api/products/:id', verifyToken, upload.fields([{ name: 'image1', maxCount: 1 }, { name: 'image2', maxCount: 1 }, { name: 'image3', maxCount: 1 }]), async (req, res) => {
    try {
        const id = req.params.id;
        const product = await Product.findOne({ id });
        
        if (!product) {
            return res.status(404).json({ success: false, message: 'Producto no encontrado' });
        }

        let currentImages = product.images && product.images.length > 0 ? [...product.images] : [product.image];
        
        if (req.files) {
            if (req.files['image1']) currentImages[0] = req.files['image1'][0].path;
            if (req.files['image2']) currentImages[1] = req.files['image2'][0].path;
            if (req.files['image3']) currentImages[2] = req.files['image3'][0].path;
        }
        
        if (req.body.imageUrl && (!req.files || !req.files['image1'])) {
            currentImages[0] = req.body.imageUrl;
        }
        
        currentImages = currentImages.filter(img => img);

        product.name = req.body.name || product.name;
        product.category = req.body.category || product.category;
        product.price = req.body.price ? parseFloat(req.body.price) : product.price;
        product.description = req.body.description || product.description;
        product.colors = req.body.colors !== undefined ? req.body.colors.split(',').map(c => c.trim()).filter(c => c) : product.colors;
        product.badge = req.body.badge !== undefined ? req.body.badge : product.badge;
        product.image = currentImages[0];
        product.images = currentImages;

        await product.save();
        res.json({ success: true, product });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// 5. Delete product (Protected)
app.delete('/api/products/:id', verifyToken, async (req, res) => {
    try {
        const result = await Product.findOneAndDelete({ id: req.params.id });
        if (result) {
            res.json({ success: true });
        } else {
            res.status(404).json({ success: false, message: 'Producto no encontrado' });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// --- ORDERS API ---

// 6. Create new order (Public)
app.post('/api/orders', async (req, res) => {
    try {
        const newOrder = new Order({
            id: 'ord_' + Date.now(),
            details: req.body 
        });
        await newOrder.save();
        
        // Send email notification
        if (transporter) {
            let itemsHtml = '';
            if (newOrder.details.type === 'cart_order') {
                itemsHtml = (newOrder.details.items || []).map(i => `<li>${i.quantity}x ${i.name} (${i.size}) - $${i.price}</li>`).join('');
            } else {
                itemsHtml = `<li>${newOrder.details.quantity || 1}x ${newOrder.details.typeName}</li>`;
            }
            
            let message = {
                from: '"Panda Shop Web" <system@pandashop.local>',
                to: 'davidcadenas2209@gmail.com',
                subject: '¡Nuevo Pedido Recibido! - ' + newOrder.id,
                html: `<h2>Tienes un nuevo pedido en Panda Shop</h2>
                       <p><b>Total:</b> $${newOrder.details.total}</p>
                       <h3>Artículos:</h3>
                       <ul>${itemsHtml}</ul>
                       <p>Ingresa al panel de Administrador para gestionarlo.</p>`
            };
            
            transporter.sendMail(message, (err, info) => {
                if (!err) console.log('Email sent successfully. Preview URL: %s', nodemailer.getTestMessageUrl(info));
            });
        }

        res.json({ success: true, order: newOrder });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// 7. Get all orders (Protected)
app.get('/api/orders', verifyToken, async (req, res) => {
    try {
        const orders = await Order.find().sort({ date: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// 8. Update order status (Protected)
app.put('/api/orders/:id/status', verifyToken, async (req, res) => {
    try {
        const order = await Order.findOneAndUpdate(
            { id: req.params.id },
            { status: req.body.status },
            { new: true }
        );
        if (order) {
            res.json({ success: true, order });
        } else {
            res.status(404).json({ success: false, message: 'Pedido no encontrado' });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// Default route for SPA
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// --- HOMEPAGE API ---

// 9. Get homepage config (Public)
app.get('/api/homepage', async (req, res) => {
    try {
        const config = await GlobalConfig.findOne({ singletonId: 'config' });
        const testimonials = await Testimonial.find({ status: 'approved' }).sort({ createdAt: -1 });
        
        let homepage = config ? (config.homepage || {}) : {};
        // Embed testimonials inside homepage object to preserve frontend compatibility
        homepage.testimonials = testimonials;
        
        res.json(homepage);
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// 10. Update homepage config (Protected)
app.put('/api/homepage', verifyToken, async (req, res) => {
    try {
        const config = await GlobalConfig.findOne({ singletonId: 'config' });
        if (config) {
            config.homepage = { ...config.homepage, ...req.body };
            await config.save();
            res.json({ success: true, homepage: config.homepage });
        } else {
            res.status(404).json({ success: false });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// 10.5 Update homepage image (Protected)
app.post('/api/homepage/image', verifyToken, upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ success: false, message: 'No file uploaded' });
    }
    res.json({ success: true, imageUrl: req.file.path });
});

// 10.5.1 Update homepage social images (Protected)
app.post('/api/homepage/social-images', verifyToken, upload.array('images', 10), (req, res) => {
    if (!req.files || req.files.length === 0) {
        return res.status(400).json({ success: false, message: 'No files uploaded' });
    }
    const imageUrls = req.files.map(file => file.path);
    res.json({ success: true, imageUrls });
});

// 10.6 Update Hero section (Protected)
app.put('/api/homepage/hero', verifyToken, async (req, res) => {
    try {
        const config = await GlobalConfig.findOne({ singletonId: 'config' });
        config.homepage.hero = { ...(config.homepage.hero || {}), ...req.body };
        config.markModified('homepage');
        await config.save();
        res.json({ success: true, hero: config.homepage.hero });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// 10.7 Update Social section (Protected)
app.put('/api/homepage/social', verifyToken, async (req, res) => {
    try {
        const config = await GlobalConfig.findOne({ singletonId: 'config' });
        config.homepage.socialCta = { ...(config.homepage.socialCta || {}), ...req.body };
        config.markModified('homepage');
        await config.save();
        res.json({ success: true, socialCta: config.homepage.socialCta });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// 10.8 Update Featured Categories (Protected)
app.put('/api/homepage/featured', verifyToken, async (req, res) => {
    try {
        const config = await GlobalConfig.findOne({ singletonId: 'config' });
        config.homepage.featuredCategories = { ...(config.homepage.featuredCategories || {}), ...req.body };
        config.markModified('homepage');
        await config.save();
        res.json({ success: true, featuredCategories: config.homepage.featuredCategories });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// 10.9 Update Creative Process (Protected)
app.put('/api/homepage/process', verifyToken, async (req, res) => {
    try {
        const config = await GlobalConfig.findOne({ singletonId: 'config' });
        config.homepage.creativeProcess = { ...(config.homepage.creativeProcess || {}), ...req.body };
        config.markModified('homepage');
        await config.save();
        res.json({ success: true, creativeProcess: config.homepage.creativeProcess });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// 11. Add testimonial (Protected) - directly approve it
app.post('/api/homepage/testimonials', verifyToken, async (req, res) => {
    try {
        const newTestimonial = new Testimonial({
            id: 'test_' + Date.now(),
            ...req.body,
            status: 'approved'
        });
        await newTestimonial.save();
        res.json({ success: true, testimonial: newTestimonial });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// 12. Delete testimonial (Protected)
app.delete('/api/homepage/testimonials/:id', verifyToken, async (req, res) => {
    try {
        const result = await Testimonial.findOneAndDelete({ id: req.params.id, status: 'approved' });
        if (result) res.json({ success: true });
        else res.status(404).json({ success: false, message: 'Testimonio no encontrado' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// 13. Submit pending testimonial (Public)
app.post('/api/testimonials/pending', async (req, res) => {
    try {
        const newTestimonial = new Testimonial({
            id: 'pend_' + Date.now(),
            ...req.body,
            status: 'pending'
        });
        await newTestimonial.save();
        res.json({ success: true, id: newTestimonial.id });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// 14. Get pending testimonials (Protected)
app.get('/api/testimonials/pending', verifyToken, async (req, res) => {
    try {
        const pending = await Testimonial.find({ status: 'pending' }).sort({ createdAt: -1 });
        res.json(pending);
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// 15. Approve pending testimonial (Protected)
app.put('/api/testimonials/pending/:id/approve', verifyToken, async (req, res) => {
    try {
        const test = await Testimonial.findOne({ id: req.params.id, status: 'pending' });
        if (!test) return res.status(404).json({ success: false, message: 'No encontrado' });
        
        test.status = 'approved';
        test.id = 'test_' + Date.now(); // convert ID prefix
        await test.save();
        
        res.json({ success: true, testimonial: test });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// 16. Reject pending testimonial (Protected)
app.delete('/api/testimonials/pending/:id', verifyToken, async (req, res) => {
    try {
        const result = await Testimonial.findOneAndDelete({ id: req.params.id, status: 'pending' });
        if (result) res.json({ success: true });
        else res.status(404).json({ success: false, message: 'No encontrado' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// --- MASTER UPDATE API ---

// Categories
app.get('/api/categories', async (req, res) => {
    try {
        const config = await GlobalConfig.findOne({ singletonId: 'config' });
        res.json(config ? config.categories : ["Camisetas", "Suéter", "Gorras", "Tazas", "Bolsos"]);
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});
app.post('/api/categories', verifyToken, async (req, res) => {
    try {
        const config = await GlobalConfig.findOne({ singletonId: 'config' });
        if (config && !config.categories.includes(req.body.category)) {
            config.categories.push(req.body.category);
            await config.save();
        }
        res.json({ success: true, categories: config ? config.categories : [] });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});
app.delete('/api/categories/:name', verifyToken, async (req, res) => {
    try {
        const config = await GlobalConfig.findOne({ singletonId: 'config' });
        if (config) {
            const decodedName = decodeURIComponent(req.params.name);
            config.categories = config.categories.filter(c => c !== decodedName);
            await config.save();
            res.json({ success: true, categories: config.categories });
        } else {
            res.status(404).json({ success: false });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// Coupons
app.get('/api/coupons', verifyToken, async (req, res) => {
    try {
        const coupons = await Coupon.find();
        res.json(coupons);
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});
app.post('/api/coupons', verifyToken, async (req, res) => {
    try {
        const newCoupon = new Coupon({
            id: 'coup_' + Date.now(),
            code: req.body.code.toUpperCase(),
            discount: parseFloat(req.body.discount),
            active: true
        });
        await newCoupon.save();
        res.json({ success: true, coupon: newCoupon });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});
app.delete('/api/coupons/:id', verifyToken, async (req, res) => {
    try {
        await Coupon.findOneAndDelete({ id: req.params.id });
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});
app.post('/api/coupons/validate', async (req, res) => {
    try {
        const code = req.body.code.toUpperCase();
        const coupon = await Coupon.findOne({ code, active: true });
        if (coupon) {
            res.json({ success: true, discount: coupon.discount });
        } else {
            res.json({ success: false, message: 'Cupón inválido o inactivo' });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// Portfolio
app.get('/api/portfolio', async (req, res) => {
    try {
        const items = await Portfolio.find();
        res.json(items);
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});
app.post('/api/portfolio', verifyToken, upload.single('image'), async (req, res) => {
    try {
        let imageUrl = req.body.image;
        if (req.file) imageUrl = req.file.path;
        
        const newItem = new Portfolio({
            id: 'port_' + Date.now(),
            image: imageUrl,
            title: req.body.title,
            desc: req.body.desc,
            tag: req.body.tag
        });
        await newItem.save();
        res.json({ success: true, item: newItem });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});
app.delete('/api/portfolio/:id', verifyToken, async (req, res) => {
    try {
        await Portfolio.findOneAndDelete({ id: req.params.id });
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// SEO
app.get('/api/seo', async (req, res) => {
    try {
        const config = await GlobalConfig.findOne({ singletonId: 'config' });
        res.json(config ? config.seo : { title: "Panda Shop", description: "Hacemos tus ideas realidad" });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});
app.put('/api/seo', verifyToken, async (req, res) => {
    try {
        const config = await GlobalConfig.findOne({ singletonId: 'config' });
        if (config) {
            config.seo = { ...(config.seo || {}), ...req.body };
            await config.save();
            res.json({ success: true, seo: config.seo });
        } else {
            res.status(404).json({ success: false });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
