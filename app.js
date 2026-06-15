/*
========================================================================
   VERTEXA PREMIUM TECHNOLOGY ACCESSORIES - CORE APPLICATION LOGIC
========================================================================
*/

// Product Database
const products = [
    {
        id: 1,
        name: "Vertexa Apex Pro ANC",
        category: "audio",
        price: 189.99,
        oldPrice: 229.99,
        rating: 4.9,
        reviews: 142,
        image: "assets/headphones.png",
        badge: "Descuento",
        badgeType: "sale",
        description: "Audífonos premium sobre la oreja con cancelación activa de ruido híbrida de 45dB, controladores dinámicos de grafeno de 40mm y hasta 60 horas de autonomía. Diseñados para audiófilos y profesionales del desarrollo.",
        specs: [
            "Cancelación Activa de Ruido (ANC) de 45dB",
            "Autonomía de batería de hasta 60 horas",
            "Conectividad Bluetooth 5.3 & Cable de 3.5mm",
            "Controladores de grafeno de 40mm",
            "Carga rápida USB-C (5 min = 5 horas)",
            "Micrófonos con reducción de ruido por IA"
        ]
    },
    {
        id: 2,
        name: "Teclado Glide-84 Wireless",
        category: "keyboards",
        price: 129.99,
        oldPrice: null,
        rating: 4.8,
        reviews: 98,
        image: "assets/keyboard.png",
        badge: "Nuevo",
        badgeType: "new",
        description: "Teclado mecánico inalámbrico premium en formato compacto de 75%. Cuenta con interruptores lineales Vertexa Yellow lubricados de fábrica, teclas PBT de doble inyección y retroiluminación RGB direccionable por software.",
        specs: [
            "Distribución compacta del 75% (84 teclas)",
            "Switches lineales Vertexa Yellow (lubricados)",
            "Keycaps PBT Double-shot perfil Cherry",
            "Conexión triple: 2.4GHz, Bluetooth 5.1, Cable USB-C",
            "Batería recargable de 4000 mAh de larga duración",
            "Chasis de acrílico translúcido con junta amortiguadora"
        ]
    },
    {
        id: 3,
        name: "Vertexa MagPulse 3-in-1",
        category: "chargers",
        price: 79.99,
        oldPrice: 89.99,
        rating: 4.7,
        reviews: 215,
        image: "assets/charger.png",
        badge: "Más Vendido",
        badgeType: "hot",
        description: "Estación de carga inalámbrica magnética de aluminio anodizado. Carga simultáneamente tu smartphone compatible con MagSafe, tu reloj inteligente y tus auriculares inalámbricos a máxima velocidad.",
        specs: [
            "Carga magnética rápida de 15W para móviles",
            "Base de carga de 5W para auriculares Qi",
            "Cargador integrado para Smartwatch de 3W",
            "Construcción en aluminio de grado aeroespacial",
            "Protección térmica contra sobrecalentamiento",
            "Luz ambiental LED con control táctil"
        ]
    },
    {
        id: 4,
        name: "AeroShell Carbon Case",
        category: "cases",
        price: 39.99,
        oldPrice: null,
        rating: 4.6,
        reviews: 84,
        image: "svg:case",
        badge: "",
        badgeType: "",
        description: "Funda protectora fabricada con fibra de carbono y Kevlar real de grado militar. Extremadamente delgada (0.6mm) pero ultrarresistente a caídas. Compatible con tecnología de carga magnética MagSafe.",
        specs: [
            "Fibra de carbono real de sarga 1500D",
            "Espesor ultra delgado de solo 0.6 mm",
            "Anillo magnético MagSafe integrado de neodimio",
            "Protección elevada para la cámara de aluminio",
            "Textura antideslizante con acabado mate premium",
            "Resistencia a impactos de grado militar"
        ]
    },
    {
        id: 5,
        name: "Vertexa Phantom IEMs",
        category: "audio",
        price: 99.99,
        oldPrice: 119.99,
        rating: 4.8,
        reviews: 57,
        image: "svg:iems",
        badge: "Oferta",
        badgeType: "sale",
        description: "Monitores intraurales (IEMs) para audiófilos con controlador híbrido (1 dinámico + 1 armadura balanceada). Cable desmontable de cobre bañado en plata de 2 pines para una definición sonora impecable.",
        specs: [
            "Controlador híbrido dual de alta resolución",
            "Cables de cobre OFC bañado en plata desmontable",
            "Carcasa ergonómica de resina médica impresa en 3D",
            "Aislamiento pasivo de ruido de hasta 26dB",
            "Conectores de 2 pines (0.78mm) de alta fidelidad",
            "Certificación oficial de audio Hi-Res"
        ]
    },
    {
        id: 6,
        name: "Cable Core Braided USB-C",
        category: "chargers",
        price: 24.99,
        oldPrice: null,
        rating: 4.9,
        reviews: 120,
        image: "svg:cable",
        badge: "",
        badgeType: "",
        description: "Cable USB-C a USB-C de alta gama con revestimiento trenzado de nylon de alta densidad y conectores de aleación de aluminio. Soporta carga rápida Power Delivery de hasta 100W y transferencia de datos de 10Gbps.",
        specs: [
            "Soporte de carga rápida de hasta 100W (PD 3.0)",
            "Velocidad de transferencia de datos de 10 Gbps USB 3.2",
            "Doble trenzado de nylon reforzado con Kevlar",
            "Conectores con carcasa metálica y alivio de tensión",
            "Longitud de 1.8 metros con organizador de cuero",
            "Chip E-Marker integrado para seguridad inteligente"
        ]
    }
];

// App State
let cart = [];
let currentCategory = "all";
let searchQuery = "";

// Vector Icon Templates
const svgIcons = {
    case: `
        <svg class="product-img-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:70%; height:70%">
            <defs>
                <linearGradient id="case-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#1e293b" />
                    <stop offset="100%" stop-color="#0f172a" />
                </linearGradient>
            </defs>
            <rect x="25" y="10" width="50" height="80" rx="10" fill="url(#case-grad)" stroke="#00f0ff" stroke-width="2"/>
            <rect x="35" y="18" width="30" height="22" rx="4" fill="#0b0f19" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
            <circle cx="43" cy="25" r="4" fill="#8a2be2"/>
            <circle cx="57" cy="25" r="4" fill="#00f0ff"/>
            <circle cx="50" cy="32" r="3" fill="#ff007f"/>
            <!-- MagSafe circle -->
            <circle cx="50" cy="58" r="14" fill="none" stroke="rgba(0, 240, 255, 0.4)" stroke-width="2" stroke-dasharray="4 2"/>
            <line x1="50" y1="72" x2="50" y2="80" stroke="rgba(0, 240, 255, 0.4)" stroke-width="2"/>
        </svg>
    `,
    iems: `
        <svg class="product-img-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:70%; height:70%">
            <path d="M25 45 C 25 25, 75 25, 75 45 C 75 60, 55 80, 45 75 C 35 70, 35 60, 25 45 Z" fill="#1e293b" stroke="#8a2be2" stroke-width="2"/>
            <path d="M45 75 L 50 90 L 58 90 L 53 75" fill="#0f172a" stroke="#00f0ff" stroke-width="1.5"/>
            <circle cx="50" cy="45" r="12" fill="none" stroke="rgba(0, 240, 255, 0.4)" stroke-width="2"/>
            <path d="M50 33 A 12 12 0 0 1 62 45" stroke="#ff007f" stroke-width="2" stroke-linecap="round"/>
            <path d="M20 15 Q 40 10 50 33" stroke="rgba(255,255,255,0.15)" stroke-width="2" fill="none"/>
        </svg>
    `,
    cable: `
        <svg class="product-img-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:70%; height:70%">
            <path d="M 20,50 Q 35,20 50,50 T 80,50" stroke="rgba(0, 240, 255, 0.6)" stroke-width="4" stroke-linecap="round" fill="none"/>
            <path d="M 20,56 Q 35,26 50,56 T 80,56" stroke="rgba(138, 43, 226, 0.6)" stroke-width="4" stroke-linecap="round" fill="none"/>
            <!-- USB C left connector -->
            <rect x="10" y="44" width="10" height="12" rx="2" fill="#0f172a" stroke="#00f0ff" stroke-width="1.5"/>
            <rect x="5" y="47" width="5" height="6" rx="1" fill="#cbd5e1"/>
            <!-- USB C right connector -->
            <rect x="80" y="44" width="10" height="12" rx="2" fill="#0f172a" stroke="#8a2be2" stroke-width="1.5"/>
            <rect x="90" y="47" width="5" height="6" rx="1" fill="#cbd5e1"/>
        </svg>
    `
};

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
    loadCartFromStorage();
    renderProducts();
    setupEventListeners();
    updateCartUI();
});

// Helper: Get Product Image HTML (PNG or custom dynamic SVG)
function getProductImageHTML(product) {
    if (product.image.startsWith("svg:")) {
        const key = product.image.split(":")[1];
        return svgIcons[key] || '';
    } else {
        return `<img src="${product.image}" class="product-img" alt="${product.name}" loading="lazy">`;
    }
}

// Render Products with Filters and Search
function renderProducts() {
    const container = document.getElementById("products-container");
    if (!container) return;

    // Filter products
    const filtered = products.filter(p => {
        const matchesCategory = currentCategory === "all" || p.category === currentCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             p.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Handle empty state
    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="grid-loader">
                <div>
                    <p style="margin-bottom: 12px; font-size: 1.25rem;">No se encontraron accesorios</p>
                    <button class="btn btn-secondary btn-sm" id="reset-filters-btn">Limpiar Búsqueda</button>
                </div>
            </div>
        `;
        document.getElementById("reset-filters-btn")?.addEventListener("click", () => {
            document.getElementById("search-input").value = "";
            searchQuery = "";
            currentCategory = "all";
            // Update active states in UI
            document.querySelectorAll(".tab-btn").forEach(btn => {
                if (btn.getAttribute("data-category") === "all") btn.classList.add("active");
                else btn.classList.remove("active");
            });
            renderProducts();
        });
        return;
    }

    // Generate HTML
    container.innerHTML = filtered.map(p => {
        const starsHTML = getStarsHTML(p.rating);
        const badgeHTML = p.badge ? `<span class="product-badge ${p.badgeType}">${p.badge}</span>` : '';
        const oldPriceHTML = p.oldPrice ? `<span class="old-price">$${p.oldPrice.toFixed(2)}</span>` : '';
        const imgHTML = getProductImageHTML(p);

        return `
            <div class="product-card" id="product-${p.id}">
                ${badgeHTML}
                <div class="product-image-container" onclick="openDetailsModal(${p.id})" style="cursor: pointer;">
                    ${imgHTML}
                </div>
                <div class="product-info">
                    <span class="product-category">${getCategoryLabel(p.category)}</span>
                    <h3 class="product-title" onclick="openDetailsModal(${p.id})">${p.name}</h3>
                    <div class="product-rating">
                        <span class="stars">${starsHTML}</span>
                        <span class="rating-count">(${p.reviews})</span>
                    </div>
                    <div class="product-footer">
                        <div class="price-container">
                            ${oldPriceHTML}
                            <span class="price">$${p.price.toFixed(2)}</span>
                        </div>
                        <button class="add-to-cart-btn" onclick="addToCart(${p.id})" aria-label="Añadir ${p.name} al carrito">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Helper: Render Star Icons
function getStarsHTML(rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    let stars = "";
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            stars += "&#9733;"; // Full star character
        } else if (i === fullStars && hasHalf) {
            stars += "&#9733;"; // Show full for simplicity in vanilla text, or custom character
        } else {
            stars += "&#9734;"; // Empty star character
        }
    }
    return stars;
}

// Helper: Format Category Text
function getCategoryLabel(cat) {
    const labels = {
        audio: "Audio Pro",
        keyboards: "Teclados Mecánicos",
        chargers: "Cargadores",
        cases: "Fundas Protectoras"
    };
    return labels[cat] || cat;
}

// Setup Header, Navigation, Filters, Modals, Forms Event Listeners
function setupEventListeners() {
    // 1. Search Box
    const searchInput = document.getElementById("search-input");
    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderProducts();
    });

    const searchSubmit = document.getElementById("search-submit");
    searchSubmit.addEventListener("click", () => {
        searchQuery = searchInput.value;
        renderProducts();
    });

    // 2. Category Filter Tabs
    const filterContainer = document.getElementById("category-filters");
    filterContainer.addEventListener("click", (e) => {
        if (e.target.classList.contains("tab-btn")) {
            // Remove active from all tabs
            document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
            // Add active to current
            e.target.classList.add("active");
            currentCategory = e.target.getAttribute("data-category");
            renderProducts();
        }
    });

    // 3. Cart Drawer Toggle
    const cartToggle = document.getElementById("cart-toggle");
    const cartClose = document.getElementById("cart-close");
    const cartOverlay = document.getElementById("cart-overlay");
    const cartDrawer = document.getElementById("cart-drawer");

    const toggleCart = () => {
        cartDrawer.classList.toggle("open");
        cartOverlay.classList.toggle("open");
    };

    cartToggle.addEventListener("click", toggleCart);
    cartClose.addEventListener("click", toggleCart);
    cartOverlay.addEventListener("click", toggleCart);
    document.getElementById("cart-empty-shop-btn")?.addEventListener("click", toggleCart);

    // 4. Modals Overlays Closes
    const detailsModal = document.getElementById("details-modal");
    const detailsClose = document.getElementById("details-close");
    
    detailsClose.addEventListener("click", () => detailsModal.classList.remove("open"));
    detailsModal.addEventListener("click", (e) => {
        if (e.target === detailsModal) detailsModal.classList.remove("open");
    });

    const checkoutModal = document.getElementById("checkout-modal");
    const checkoutClose = document.getElementById("checkout-close");
    checkoutClose.addEventListener("click", () => checkoutModal.classList.remove("open"));
    
    // 5. Mobile Menu Toggle
    const mobileToggle = document.getElementById("mobile-toggle");
    const mobileMenu = document.getElementById("mobile-menu-drawer");
    const mobileMenuCloseBtn = document.getElementById("mobile-menu-close-btn");

    mobileToggle.addEventListener("click", () => {
        mobileMenu.classList.add("open");
    });

    const closeMobileMenu = () => {
        mobileMenu.classList.remove("open");
    };

    mobileMenuCloseBtn.addEventListener("click", closeMobileMenu);
    
    // Close mobile menu on link click
    document.querySelectorAll(".mobile-link").forEach(link => {
        link.addEventListener("click", closeMobileMenu);
    });

    // 6. Checkout Flow Controls
    const checkoutBtn = document.getElementById("checkout-btn");
    checkoutBtn.addEventListener("click", () => {
        if (cart.length === 0) {
            showToast("Tu carrito está vacío. Añade productos para comprar.", "warning");
            return;
        }
        // Close Cart Drawer
        cartDrawer.classList.remove("open");
        cartOverlay.classList.remove("open");
        
        // Open Checkout Modal
        openCheckoutWizard();
    });

    // Cancel checkout
    document.getElementById("checkout-cancel-1").addEventListener("click", () => {
        checkoutModal.classList.remove("open");
    });

    // Checkout Forms Multi-step submissions
    const shippingForm = document.getElementById("shipping-form");
    const paymentForm = document.getElementById("payment-form");

    shippingForm.addEventListener("submit", (e) => {
        e.preventDefault();
        // Move to Step 2
        goToStep(2);
    });

    // Format credit card spaces
    const cardNumInput = document.getElementById("card-number");
    cardNumInput.addEventListener("input", (e) => {
        let val = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        let formatted = "";
        for (let i = 0; i < val.length; i++) {
            if (i > 0 && i % 4 === 0) {
                formatted += " ";
            }
            formatted += val[i];
        }
        e.target.value = formatted;
    });

    // Format card expiry MM/YY
    const cardExpiryInput = document.getElementById("card-expiry");
    cardExpiryInput.addEventListener("input", (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length > 2) {
            e.target.value = val.substring(0, 2) + '/' + val.substring(2, 4);
        } else {
            e.target.value = val;
        }
    });

    document.getElementById("payment-back").addEventListener("click", () => {
        goToStep(1);
    });

    paymentForm.addEventListener("submit", (e) => {
        e.preventDefault();
        // Process mock order
        completeCheckoutOrder();
    });

    document.getElementById("success-close-btn").addEventListener("click", () => {
        checkoutModal.classList.remove("open");
        clearCart();
    });

    // 7. Newsletter Subscription Form
    const subscribeForm = document.getElementById("subscribe-form");
    subscribeForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("subscriber-email").value;
        showToast(`¡Gracias! Has sido registrado con: ${email}`, "success");
        subscribeForm.reset();
    });
}

// ==========================================
// SHOPPING CART STATE MANAGEMENT
// ==========================================

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.product.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ product, quantity: 1 });
    }

    saveCartToStorage();
    updateCartUI();
    showToast(`"${product.name}" añadido al carrito`, "success");
}

// Remove Item from Cart
function removeCartItem(productId) {
    const index = cart.findIndex(item => item.product.id === productId);
    if (index > -1) {
        const name = cart[index].product.name;
        cart.splice(index, 1);
        saveCartToStorage();
        updateCartUI();
        showToast(`"${name}" eliminado del carrito`, "warning");
    }
}

// Change Quantity in Cart
function updateQuantity(productId, amount) {
    const item = cart.find(item => item.product.id === productId);
    if (!item) return;

    item.quantity += amount;
    if (item.quantity <= 0) {
        removeCartItem(productId);
    } else {
        saveCartToStorage();
        updateCartUI();
    }
}

// Clear Cart
function clearCart() {
    cart = [];
    saveCartToStorage();
    updateCartUI();
}

// Update Cart Drawer UI
function updateCartUI() {
    const countBadge = document.getElementById("cart-count");
    const cartContainer = document.getElementById("cart-items-container");
    const subtotalText = document.getElementById("cart-subtotal");
    const totalText = document.getElementById("cart-total");
    const cartFooter = document.getElementById("cart-totals-section");

    // Total count of items
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    countBadge.textContent = totalCount;

    // If empty
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart-message">
                <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                <p>Tu carrito está vacío</p>
                <a href="#catalog-section" class="btn btn-secondary btn-sm" onclick="document.getElementById('cart-close').click()">Explorar Tienda</a>
            </div>
        `;
        cartFooter.style.display = "none";
        return;
    }

    // If items exist
    cartFooter.style.display = "block";
    cartContainer.innerHTML = cart.map(item => {
        const p = item.product;
        const imgHTML = getProductImageHTML(p);
        return `
            <div class="cart-item" id="cart-item-${p.id}">
                <div class="cart-item-image">
                    ${imgHTML}
                </div>
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${p.name}</h4>
                    <span class="cart-item-price">$${p.price.toFixed(2)}</span>
                    <div class="cart-item-controls">
                        <div class="quantity-selector">
                            <button class="qty-btn" onclick="updateQuantity(${p.id}, -1)">-</button>
                            <span class="qty-val">${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQuantity(${p.id}, 1)">+</button>
                        </div>
                        <button class="cart-item-remove" onclick="removeCartItem(${p.id})">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                            <span style="margin-left:4px;">Quitar</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // Compute costs
    const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    subtotalText.textContent = `$${subtotal.toFixed(2)}`;
    totalText.textContent = `$${subtotal.toFixed(2)}`; // Free shipping simulation
}

// Local Storage Persistence
function saveCartToStorage() {
    localStorage.setItem("vertexa_cart", JSON.stringify(cart));
}

function loadCartFromStorage() {
    const saved = localStorage.getItem("vertexa_cart");
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            // Re-match instances to active data in case pricing changed
            cart = parsed.map(item => {
                const freshProduct = products.find(p => p.id === item.product.id);
                return freshProduct ? { product: freshProduct, quantity: item.quantity } : null;
            }).filter(item => item !== null);
        } catch (e) {
            console.error("Error cargando carrito de localStorage:", e);
            cart = [];
        }
    }
}

// ==========================================
// MODALS MANAGEMENT
// ==========================================

// Open Details Modal
window.openDetailsModal = function(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById("details-modal");
    const container = document.getElementById("details-modal-content");
    const starsHTML = getStarsHTML(product.rating);
    const imgHTML = getProductImageHTML(product);

    container.innerHTML = `
        <div class="modal-visuals">
            ${imgHTML}
        </div>
        <div class="modal-info">
            <span class="product-category">${getCategoryLabel(product.category)}</span>
            <h2 class="modal-title">${product.name}</h2>
            <div class="modal-price-rating">
                <span class="modal-price">$${product.price.toFixed(2)}</span>
                <div class="product-rating">
                    <span class="stars">${starsHTML}</span>
                    <span class="rating-count">(${product.reviews} reseñas)</span>
                </div>
            </div>
            <p class="modal-desc">${product.description}</p>
            <h3 class="modal-specs-title">Especificaciones Clave:</h3>
            <ul class="modal-specs">
                ${product.specs.map(spec => `<li>${spec}</li>`).join('')}
            </ul>
            <div class="modal-actions">
                <button class="btn btn-primary" onclick="addToCartAndClose(${product.id})" style="flex-grow:1;">
                    Añadir al Carrito
                </button>
                <button class="btn btn-secondary" onclick="document.getElementById('details-close').click()">
                    Cerrar
                </button>
            </div>
        </div>
    `;

    modal.classList.add("open");
};

// Add item from details and close details modal
window.addToCartAndClose = function(productId) {
    addToCart(productId);
    document.getElementById("details-close").click();
};

// ==========================================
// CHECKOUT WIZARD FLOW
// ==========================================

// Open checkout wizard and reset steps
function openCheckoutWizard() {
    const checkoutModal = document.getElementById("checkout-modal");
    
    // Reset forms
    document.getElementById("shipping-form").reset();
    document.getElementById("payment-form").reset();
    
    // Go to first step
    goToStep(1);
    
    checkoutModal.classList.add("open");
}

// Navigate Wizard Steps
function goToStep(stepNumber) {
    // Hide all contents
    document.querySelectorAll(".checkout-step-content").forEach(el => el.classList.remove("active"));
    
    // Update step indicator classes
    const ind1 = document.getElementById("step-ind-1");
    const ind2 = document.getElementById("step-ind-2");
    const ind3 = document.getElementById("step-ind-3");
    
    if (stepNumber === 1) {
        document.getElementById("shipping-form").classList.add("active");
        ind1.className = "step-indicator active";
        ind2.className = "step-indicator";
        ind3.className = "step-indicator";
    } else if (stepNumber === 2) {
        document.getElementById("payment-form").classList.add("active");
        ind1.className = "step-indicator completed";
        ind2.className = "step-indicator active";
        ind3.className = "step-indicator";
    } else if (stepNumber === 3) {
        document.getElementById("checkout-success").classList.add("active");
        ind1.className = "step-indicator completed";
        ind2.className = "step-indicator completed";
        ind3.className = "step-indicator active";
    }
}

// Complete Checkout & Simulate Order placement
function completeCheckoutOrder() {
    const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const grandTotal = `$${subtotal.toFixed(2)}`;
    
    // Generate mock order ID
    const orderNum = Math.floor(100000 + Math.random() * 900000);
    
    // Populate success screen details
    document.getElementById("success-order-id").textContent = `#VTX-${orderNum}`;
    document.getElementById("success-order-total").textContent = grandTotal;
    
    // Go to success view
    goToStep(3);
    showToast("¡Pago procesado con éxito!", "success");
}

// ==========================================
// TOAST NOTIFICATIONS
// ==========================================

function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    // Set icon based on type
    let icon = "";
    if (type === "success") {
        icon = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    } else if (type === "warning") {
        icon = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
    } else {
        icon = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
    }

    toast.innerHTML = `
        ${icon}
        <span class="toast-message">${message}</span>
        <button class="toast-close">&times;</button>
    `;

    container.appendChild(toast);

    // Toast Close Button Event
    toast.querySelector(".toast-close").addEventListener("click", () => {
        removeToast(toast);
    });

    // Auto-remove toast
    setTimeout(() => {
        removeToast(toast);
    }, 3500);
}

function removeToast(toast) {
    if (!toast.parentNode) return;
    toast.classList.add("hide");
    toast.addEventListener("animationend", () => {
        toast.remove();
    });
}
