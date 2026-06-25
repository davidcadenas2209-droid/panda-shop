const fs = require('fs');

let html = fs.readFileSync('admin.html', 'utf8');

// 1. Reemplazar Sidebar Navigation
const sidebarNavOld = `<a href="#" id="nav-homepage" class="flex items-center gap-3 py-2 px-4 hover:bg-white/5 rounded-lg font-label-md text-white/70 transition-colors">
                    <span class="material-symbols-outlined">home</span>
                    Inicio
                </a>
                <a href="#" id="nav-products" class="flex items-center gap-3 py-2 px-4 bg-white/10 rounded-lg font-label-md text-white transition-colors">
                    <span class="material-symbols-outlined">inventory_2</span>
                    Productos
                </a>
                <a href="#" id="nav-orders" class="flex items-center gap-3 py-2 px-4 hover:bg-white/5 rounded-lg font-label-md text-white/70 transition-colors">
                    <span class="material-symbols-outlined">shopping_bag</span>
                    Pedidos
                </a>`;

const sidebarNavNew = `<a href="#" id="nav-dashboard" class="flex items-center gap-3 py-2 px-4 hover:bg-white/5 rounded-lg font-label-md text-white/70 transition-colors">
                    <span class="material-symbols-outlined">analytics</span>
                    Dashboard
                </a>
                <a href="#" id="nav-homepage" class="flex items-center gap-3 py-2 px-4 hover:bg-white/5 rounded-lg font-label-md text-white/70 transition-colors">
                    <span class="material-symbols-outlined">home</span>
                    Inicio / SEO
                </a>
                <a href="#" id="nav-products" class="flex items-center gap-3 py-2 px-4 bg-white/10 rounded-lg font-label-md text-white transition-colors">
                    <span class="material-symbols-outlined">inventory_2</span>
                    Productos
                </a>
                <a href="#" id="nav-categories" class="flex items-center gap-3 py-2 px-4 hover:bg-white/5 rounded-lg font-label-md text-white/70 transition-colors">
                    <span class="material-symbols-outlined">category</span>
                    Categorías
                </a>
                <a href="#" id="nav-orders" class="flex items-center gap-3 py-2 px-4 hover:bg-white/5 rounded-lg font-label-md text-white/70 transition-colors">
                    <span class="material-symbols-outlined">shopping_bag</span>
                    Pedidos
                </a>
                <a href="#" id="nav-coupons" class="flex items-center gap-3 py-2 px-4 hover:bg-white/5 rounded-lg font-label-md text-white/70 transition-colors">
                    <span class="material-symbols-outlined">local_offer</span>
                    Cupones
                </a>
                <a href="#" id="nav-portfolio" class="flex items-center gap-3 py-2 px-4 hover:bg-white/5 rounded-lg font-label-md text-white/70 transition-colors">
                    <span class="material-symbols-outlined">photo_library</span>
                    Portafolio Web
                </a>`;

html = html.replace(sidebarNavOld, sidebarNavNew);

// 2. Añadir secciones
const dashboardSection = `
            <!-- DASHBOARD SECTION -->
            <div id="dashboard-section" class="hidden">
                <div class="flex justify-between items-center mb-8">
                    <h1 class="text-headline-md font-display text-primary">Panel de Control</h1>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div class="bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/30 flex flex-col gap-2">
                        <span class="material-symbols-outlined text-primary bg-primary/10 w-fit p-3 rounded-xl mb-2">payments</span>
                        <p class="text-label-md text-on-surface-variant uppercase tracking-wider">Ingresos (Completados)</p>
                        <h2 id="dash-revenue" class="text-display-sm font-bold text-primary">$0.00</h2>
                    </div>
                    <div class="bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/30 flex flex-col gap-2">
                        <span class="material-symbols-outlined text-[#FF9800] bg-[#FF9800]/10 w-fit p-3 rounded-xl mb-2">pending_actions</span>
                        <p class="text-label-md text-on-surface-variant uppercase tracking-wider">Pedidos Pendientes</p>
                        <h2 id="dash-pending" class="text-display-sm font-bold text-primary">0</h2>
                    </div>
                    <div class="bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/30 flex flex-col gap-2">
                        <span class="material-symbols-outlined text-[#00E5FF] bg-[#00E5FF]/10 w-fit p-3 rounded-xl mb-2">inventory_2</span>
                        <p class="text-label-md text-on-surface-variant uppercase tracking-wider">Productos Activos</p>
                        <h2 id="dash-products" class="text-display-sm font-bold text-primary">0</h2>
                    </div>
                </div>
            </div>
`;

const categoriesSection = `
            <!-- CATEGORIES SECTION -->
            <div id="categories-section" class="hidden">
                <div class="flex justify-between items-center mb-8">
                    <h1 class="text-headline-md font-display text-primary">Categorías</h1>
                    <form id="add-category-form" class="flex gap-2">
                        <input type="text" id="new-category-name" class="input-box" placeholder="Nueva Categoría" required>
                        <button type="submit" class="btn btn--primary">Añadir</button>
                    </form>
                </div>
                <div class="bg-white rounded-2xl shadow-sm border border-outline-variant/30 overflow-hidden p-6">
                    <div id="categories-list" class="flex flex-wrap gap-2"></div>
                </div>
            </div>
`;

const couponsSection = `
            <!-- COUPONS SECTION -->
            <div id="coupons-section" class="hidden">
                <div class="flex justify-between items-center mb-8">
                    <h1 class="text-headline-md font-display text-primary">Cupones de Descuento</h1>
                </div>
                <div class="bg-white rounded-2xl shadow-sm border border-outline-variant/30 p-6 mb-8">
                    <form id="add-coupon-form" class="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                        <div>
                            <label class="form-label">Código (ej. PANDA10)</label>
                            <input type="text" id="c-code" class="input-box uppercase" required>
                        </div>
                        <div>
                            <label class="form-label">Descuento (ej. 0.1 para 10%)</label>
                            <input type="number" step="0.01" min="0" max="1" id="c-discount" class="input-box" required>
                        </div>
                        <div>
                            <button type="submit" class="btn btn--primary w-full">Crear Cupón</button>
                        </div>
                    </form>
                </div>
                <div class="bg-white rounded-2xl shadow-sm border border-outline-variant/30 overflow-hidden p-6">
                    <div id="coupons-list" class="flex flex-col gap-2"></div>
                </div>
            </div>
`;

const portfolioSection = `
            <!-- PORTFOLIO SECTION -->
            <div id="portfolio-section" class="hidden">
                <div class="flex justify-between items-center mb-8">
                    <h1 class="text-headline-md font-display text-primary">Portafolio Web</h1>
                    <button id="add-portfolio-btn" class="btn btn--primary">
                        <span class="material-symbols-outlined text-[20px]">add</span>
                        Añadir Proyecto
                    </button>
                </div>
                <div id="portfolio-form-container" class="hidden bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/30 mb-8">
                    <form id="add-portfolio-form" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div class="md:col-span-2">
                            <label class="form-label">Imagen</label>
                            <input type="file" id="port-image" class="input-box" accept="image/*" required>
                        </div>
                        <div class="md:col-span-2">
                            <label class="form-label">Título</label>
                            <input type="text" id="port-title" class="input-box" required>
                        </div>
                        <div class="md:col-span-2">
                            <label class="form-label">Descripción</label>
                            <textarea id="port-desc" class="input-box" rows="2" required></textarea>
                        </div>
                        <div>
                            <label class="form-label">Etiqueta (ej. Indumentaria)</label>
                            <input type="text" id="port-tag" class="input-box" required>
                        </div>
                        <div class="md:col-span-2 flex justify-end gap-2">
                            <button type="button" id="cancel-portfolio-btn" class="btn btn--ghost">Cancelar</button>
                            <button type="submit" class="btn btn--primary">Guardar Proyecto</button>
                        </div>
                    </form>
                </div>
                <div class="bg-white rounded-2xl shadow-sm border border-outline-variant/30 overflow-hidden">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-surface-container-low border-b border-outline-variant/50">
                                <th class="p-4 font-label-md text-on-surface-variant">Imagen</th>
                                <th class="p-4 font-label-md text-on-surface-variant">Título</th>
                                <th class="p-4 font-label-md text-on-surface-variant">Acciones</th>
                            </tr>
                        </thead>
                        <tbody id="portfolio-table-body"></tbody>
                    </table>
                </div>
            </div>
`;

const seoSection = `
                <!-- SEO Editor -->
                <div class="bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/30 mb-8">
                    <div class="flex items-center gap-3 mb-6">
                        <span class="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg">search</span>
                        <h3 class="text-headline-sm font-display">SEO Global</h3>
                    </div>
                    <form id="seo-form" class="grid grid-cols-1 gap-4">
                        <div>
                            <label class="form-label">Título de la Web</label>
                            <input type="text" id="seo-title" class="input-box" placeholder="Panda Shop">
                        </div>
                        <div>
                            <label class="form-label">Descripción Meta</label>
                            <textarea id="seo-desc" class="input-box" rows="2" placeholder="Hacemos tus ideas realidad..."></textarea>
                        </div>
                        <div class="flex justify-end">
                            <button type="submit" class="btn btn--primary flex items-center gap-2">
                                <span class="material-symbols-outlined text-[18px]">save</span>
                                Guardar SEO
                            </button>
                        </div>
                    </form>
                </div>
`;

html = html.replace('<!-- PRODUCTS SECTION -->', dashboardSection + categoriesSection + couponsSection + portfolioSection + '\\n            <!-- PRODUCTS SECTION -->');
html = html.replace('<!-- Hero Section Editor -->', seoSection + '\\n                <!-- Hero Section Editor -->');

fs.writeFileSync('admin.html', html);
console.log('HTML injected successfully.');
