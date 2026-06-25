// Panda Shop Global Cart System

// Configuración Global
const CART_STORAGE_KEY = 'pandaShopCart';

// Estado del Carrito
let cart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];
let currentCoupon = null;

// 1. Inyectar el HTML del Drawer del Carrito en el Body
const injectCartDrawer = () => {
    const drawerHTML = `
        <!-- Overlay oscuro -->
        <div id="cart-overlay" class="fixed inset-0 bg-black/50 z-[100] hidden backdrop-blur-sm transition-opacity duration-300 opacity-0"></div>
        
        <!-- Drawer Lateral -->
        <div id="cart-drawer" class="fixed top-0 right-0 h-full w-full max-w-md bg-surface shadow-2xl z-[101] transform translate-x-full transition-transform duration-300 flex flex-col hidden">
            <!-- Header del Carrito -->
            <div class="px-6 py-4 border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-low">
                <h2 class="text-headline-sm font-headline-sm text-primary font-bold flex items-center gap-2">
                    <span class="material-symbols-outlined">shopping_cart</span> Tu Pedido
                </h2>
                <button id="close-cart-btn" class="p-2 rounded-full hover:bg-surface-variant text-on-surface-variant hover:text-primary transition-colors">
                    <span class="material-symbols-outlined">close</span>
                </button>
            </div>
            
            <!-- Items del Carrito -->
            <div id="cart-items-container" class="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
                <!-- Los items se inyectan aquí -->
            </div>
            
            <!-- Footer del Carrito (Checkout) -->
            <div class="p-6 border-t border-outline-variant/30 bg-surface-container-lowest">
                <div class="mb-4 flex gap-2">
                    <input type="text" id="cart-coupon-input" class="w-full px-3 py-2 bg-surface-container border border-outline-variant/50 rounded-lg text-sm text-on-surface uppercase outline-none focus:border-primary" placeholder="CÓDIGO DE DESCUENTO">
                    <button id="apply-coupon-btn" class="px-4 py-2 bg-surface-variant text-on-surface-variant rounded-lg text-sm font-bold hover:bg-primary hover:text-white transition-colors">Aplicar</button>
                </div>
                <div id="coupon-message" class="text-xs mb-4 hidden"></div>
                
                <div class="flex justify-between items-center mb-1 hidden" id="subtotal-row">
                    <span class="text-label-md font-label-md text-on-surface-variant uppercase">Subtotal</span>
                    <span id="cart-subtotal" class="text-label-md font-bold text-on-surface-variant">$0.00</span>
                </div>
                <div class="flex justify-between items-center mb-4">
                    <span class="text-label-md font-label-md text-on-surface-variant uppercase">Total</span>
                    <span id="cart-total" class="text-headline-md font-headline-md text-primary font-black">$0.00</span>
                </div>
                <button id="checkout-whatsapp-btn" class="w-full py-4 bg-[#25D366] hover:bg-[#1DA851] text-white rounded-xl font-label-md text-label-md font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2">
                    <span class="material-symbols-outlined">chat</span>
                    Completar por WhatsApp
                </button>
            </div>
        </div>
    `;
    
    // Evitar inyección múltiple
    if (!document.getElementById('cart-drawer')) {
        document.body.insertAdjacentHTML('beforeend', drawerHTML);
    }
};

// 2. Lógica para Abrir y Cerrar el Carrito
const openCart = () => {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    
    overlay.classList.remove('hidden');
    drawer.classList.remove('hidden'); // Remove hidden so it can be animated
    
    // Pequeño delay para permitir que el display:block se aplique antes de animar opacidad
    setTimeout(() => {
        overlay.classList.remove('opacity-0');
        drawer.classList.remove('translate-x-full');
    }, 20); // Slightly increased delay to ensure browser paints the 'hidden' removal
    renderCartItems();
};

const closeCart = () => {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    
    drawer.classList.add('translate-x-full');
    overlay.classList.add('opacity-0');
    setTimeout(() => {
        overlay.classList.add('hidden');
        drawer.classList.add('hidden'); // Re-add hidden after transition finishes
    }, 300); // Coincide con la duración de la transición
};

// 3. Lógica para Agregar al Carrito
// Item structure: { id, name, price, size, color, quantity, image, type }
window.addToCart = (item) => {
    // Buscar si ya existe el mismo item (mismo id, misma talla y color)
    const existingItemIndex = cart.findIndex(i => i.id === item.id && i.size === item.size && i.color === item.color && i.type === item.type);
    
    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += item.quantity || 1;
    } else {
        cart.push({
            ...item,
            quantity: item.quantity || 1
        });
    }
    
    saveCart();
    updateCartCounters();
    openCart();
};

window.removeFromCart = (index) => {
    cart.splice(index, 1);
    saveCart();
    renderCartItems();
    updateCartCounters();
};

window.updateQuantity = (index, change) => {
    if(cart[index]) {
        cart[index].quantity += change;
        if(cart[index].quantity <= 0) {
            window.removeFromCart(index);
        } else {
            saveCart();
            renderCartItems();
            updateCartCounters();
        }
    }
};

const saveCart = () => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
};

// 4. Renderizar Items en el HTML del Drawer
const renderCartItems = () => {
    const container = document.getElementById('cart-items-container');
    const totalEl = document.getElementById('cart-total');
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="flex flex-col items-center justify-center h-full text-center opacity-50 py-10">
                <span class="material-symbols-outlined text-display-lg mb-4">shopping_bag</span>
                <p class="text-body-lg font-body-lg text-primary">Tu carrito está vacío</p>
            </div>
        `;
        totalEl.innerText = '$0.00';
        return;
    }
    
    let total = 0;
    container.innerHTML = '';
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        container.innerHTML += `
            <div class="flex gap-4 p-4 bg-surface-container-lowest border border-outline-variant/30 rounded-xl">
                <img src="${item.image}" class="w-20 h-20 object-cover rounded-lg bg-surface-container" alt="${item.name}">
                <div class="flex-1 flex flex-col">
                    <div class="flex justify-between items-start mb-1">
                        <h4 class="text-label-md font-bold text-primary line-clamp-1">${item.name}</h4>
                        <button onclick="removeFromCart(${index})" class="text-on-surface-variant hover:text-error transition-colors">
                            <span class="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                    </div>
                    <p class="text-caption text-on-surface-variant mb-2">Talla: ${item.size || 'Única'}${item.color ? ' | Color: ' + item.color : ''} ${item.type === 'custom' ? '| <span class="text-secondary">Diseño Personalizado</span>' : ''}</p>
                    
                    <div class="flex justify-between items-center mt-auto">
                        <div class="flex items-center gap-2 border border-outline-variant/50 rounded-lg p-1">
                            <button onclick="updateQuantity(${index}, -1)" class="w-6 h-6 flex items-center justify-center hover:bg-surface-container-high rounded text-primary"><span class="material-symbols-outlined text-[16px]">remove</span></button>
                            <span class="text-caption font-bold w-4 text-center">${item.quantity}</span>
                            <button onclick="updateQuantity(${index}, 1)" class="w-6 h-6 flex items-center justify-center hover:bg-surface-container-high rounded text-primary"><span class="material-symbols-outlined text-[16px]">add</span></button>
                        </div>
                        <span class="text-label-md font-bold text-primary">$${itemTotal.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        `;
    });
    

    const subtotalEl = document.getElementById('cart-subtotal');
    const subtotalRow = document.getElementById('subtotal-row');
    
    if (currentCoupon) {
        subtotalRow.classList.remove('hidden');
        subtotalEl.innerText = `$${total.toFixed(2)}`;
        const discounted = total - (total * currentCoupon.discount);
        totalEl.innerText = `$${discounted.toFixed(2)}`;
    } else {
        subtotalRow.classList.add('hidden');
        totalEl.innerText = `$${total.toFixed(2)}`;
    }
};

// 5. Actualizar los Globos Contadores de los Iconos de Carrito
// 5. Actualizar los Globos Contadores de los Iconos de Carrito
const updateCartCounters = () => {
    const count = cart.reduce((acc, item) => acc + item.quantity, 0);
    const spans = document.querySelectorAll('.material-symbols-outlined');
    spans.forEach(span => {
        if (span.innerText.trim() === 'shopping_cart' || span.getAttribute('data-icon') === 'shopping_cart') {
            const btn = span.closest('button');
            if (btn) {
                const existingBadge = btn.querySelector('.cart-badge');
                if(existingBadge) existingBadge.remove();
                
                if (count > 0) {
                    btn.style.position = 'relative';
                    btn.innerHTML += `<span class="cart-badge absolute top-0 right-0 bg-error text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-sm transform translate-x-1 -translate-y-1">${count}</span>`;
                }
            }
        }
    });
};

// 6. Checkout WhatsApp
const checkoutWhatsApp = async () => {
    if(cart.length === 0) return;
    
    let total = 0;
    let message = "Hola, me gustaría realizar el siguiente pedido:\n\n";
    
    const items = cart.map((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        message += `${index + 1}. *${item.name}*\n`;
        message += `   - Talla: ${item.size || 'Única'}\n`;
        if (item.color) message += `   - Color: ${item.color}\n`;
        message += `   - Cantidad: ${item.quantity}\n`;
        if(item.type === 'custom') {
            message += `   - Detalles: Personalización Incluida\n`;
        }
        message += `   - Subtotal: $${itemTotal.toFixed(2)}\n\n`;
        
        return {
            name: item.name,
            size: item.size || 'Única',
            color: item.color,
            quantity: item.quantity,
            price: item.price
        };
    });
    

    let finalTotal = total;
    if (currentCoupon) {
        finalTotal = total - (total * currentCoupon.discount);
        message += `*Subtotal: ${total.toFixed(2)}*\n`;
        message += `*Cupón aplicado: ${currentCoupon.code} (-${(currentCoupon.discount * 100).toFixed(0)}%)*\n`;
    }
    
    const orderDetails = {
        type: 'cart_order',
        items: items,
        total: finalTotal,
        coupon: currentCoupon ? currentCoupon.code : null
    };
    
    message += `*Total a pagar: ${finalTotal.toFixed(2)}*\n\n`;
    message += "¿Podrían indicarme los métodos de pago disponibles?";
    
    try {
        await fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderDetails)
        });
        
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/584129796502?text=${encodedMessage}`;
        window.open(whatsappUrl, '_blank');
        
        // Limpiar carrito tras completar
        cart = [];
        currentCoupon = null;
        if(document.getElementById('cart-coupon-input')) document.getElementById('cart-coupon-input').value = '';
        if(document.getElementById('coupon-message')) document.getElementById('coupon-message').classList.add('hidden');
        saveCart();
        renderCartItems();
        updateCartCounters();
        closeCart();
    } catch (error) {
        console.error("Error al registrar pedido:", error);
        alert("Ocurrió un error procesando el pedido.");
    }
};

// 7. Inicialización
document.addEventListener('DOMContentLoaded', () => {
    injectCartDrawer();
    
    // Binding events
    document.getElementById('close-cart-btn').addEventListener('click', closeCart);
    document.getElementById('cart-overlay').addEventListener('click', closeCart);
    document.getElementById('checkout-whatsapp-btn').addEventListener('click', checkoutWhatsApp);
    // Coupon Binding
    const applyBtn = document.getElementById('apply-coupon-btn');
    if(applyBtn) {
        applyBtn.addEventListener('click', async () => {
            const code = document.getElementById('cart-coupon-input').value.trim();
            const msgEl = document.getElementById('coupon-message');
            if(!code) return;
            
            try {
                const res = await fetch('/api/coupons/validate', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ code })
                });
                const data = await res.json();
                msgEl.classList.remove('hidden');
                
                if(data.success) {
                    currentCoupon = { code: code.toUpperCase(), discount: data.discount };
                    msgEl.className = 'text-xs font-bold mb-4 text-[#25D366]';
                    msgEl.innerText = '¡Cupón aplicado exitosamente!';
                    renderCartItems();
                } else {
                    currentCoupon = null;
                    msgEl.className = 'text-xs font-bold mb-4 text-error';
                    msgEl.innerText = data.message || 'Cupón inválido';
                    renderCartItems();
                }
            } catch (err) {
                console.error(err);
            }
        });
    }

    
    // Bindear todos los botones de abrir carrito
    const spans = document.querySelectorAll('.material-symbols-outlined');
    spans.forEach(span => {
        if (span.innerText.trim() === 'shopping_cart' || span.getAttribute('data-icon') === 'shopping_cart') {
            const btn = span.closest('button');
            if (btn) {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    openCart();
                });
            }
        }
    });
    
    updateCartCounters();
});
