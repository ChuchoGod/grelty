// ===== Datos Simulados =====
let currentUser = null;
let cart = [];
let products = [
    { id: 1, name: "Vestido Elegante", category: "ropa", price: 89.99, icon: "👗" },
    { id: 2, name: "Camisa Casual", category: "ropa", price: 45.99, icon: "👔" },
    { id: 3, name: "Pantalón de Mezclilla", category: "ropa", price: 69.99, icon: "👖" },
    { id: 4, name: "Chaqueta de Cuero", category: "ropa", price: 159.99, icon: "🧥" },
    { id: 5, name: "Zapatos Deportivos", category: "zapatos", price: 99.99, icon: "👟" },
    { id: 6, name: "Botas Elegantes", category: "zapatos", price: 129.99, icon: "👢" },
    { id: 7, name: "Sandalias de Verano", category: "zapatos", price: 39.99, icon: "👡" },
    { id: 8, name: "Bolso de Mano", category: "accesorios", price: 79.99, icon: "👜" },
    { id: 9, name: "Gafas de Sol", category: "accesorios", price: 49.99, icon: "🕶️" },
    { id: 10, name: "Reloj de Pulsera", category: "accesorios", price: 199.99, icon: "⌚" },
    { id: 11, name: "Bufanda de Lana", category: "accesorios", price: 29.99, icon: "🧣" },
    { id: 12, name: "Sombrero Fedora", category: "accesorios", price: 34.99, icon: "🎩" }
];

let orders = [
    {
        id: "ORD-001",
        date: "2024-11-25",
        status: "entregado",
        items: [
            { name: "Vestido Elegante", quantity: 1, price: 89.99 },
            { name: "Zapatos Deportivos", quantity: 1, price: 99.99 }
        ],
        total: 189.98
    },
    {
        id: "ORD-002",
        date: "2024-11-28",
        status: "en-camino",
        items: [
            { name: "Chaqueta de Cuero", quantity: 1, price: 159.99 },
            { name: "Gafas de Sol", quantity: 1, price: 49.99 }
        ],
        total: 209.98
    },
    {
        id: "ORD-003",
        date: "2024-11-30",
        status: "preparando",
        items: [
            { name: "Bolso de Mano", quantity: 2, price: 79.99 }
        ],
        total: 159.98
    }
];

// ===== Local Storage =====
function saveToLocalStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function getFromLocalStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
}

// ===== Autenticación =====
document.addEventListener('DOMContentLoaded', function() {
    // Cargar carrito desde localStorage
    cart = getFromLocalStorage('cart') || [];
    currentUser = getFromLocalStorage('currentUser');
    
    // Cargar modo oscuro desde localStorage
    const darkMode = getFromLocalStorage('darkMode');
    if (darkMode) {
        document.body.classList.add('dark-mode');
        updateDarkModeIcon();
    }
    
    // Manejar formulario de login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Credenciales de acceso
            if (email === 'emiliocamas12@gmail.com' && password === '12345') {
                currentUser = {
                    email: email,
                    name: "Emilio Camas",
                    firstName: "Emilio",
                    lastName: "Camas",
                    phone: "",
                    address: "",
                    city: "",
                    postalCode: "",
                    country: ""
                };
                saveToLocalStorage('currentUser', currentUser);
                alert('¡Inicio de sesión exitoso!');
                window.location.href = 'menu.html';
            } else {
                alert('Credenciales incorrectas. Por favor, verifica tu correo y contraseña.');
            }
        });
    }
    
    // Manejar formularios de perfil
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Perfil actualizado correctamente');
        });
    }
    
    const addressForm = document.getElementById('addressForm');
    if (addressForm) {
        addressForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Dirección guardada correctamente');
        });
    }
    
    const passwordForm = document.getElementById('passwordForm');
    if (passwordForm) {
        passwordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const newPass = document.getElementById('newPassword').value;
            const confirmPass = document.getElementById('confirmPassword').value;
            
            if (newPass !== confirmPass) {
                alert('Las contraseñas no coinciden');
                return;
            }
            alert('Contraseña cambiada correctamente');
            e.target.reset();
        });
    }
});

function logout() {
    if (confirm('¿Deseas cerrar sesión?')) {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    }
}

function navigateTo(page) {
    window.location.href = page;
}

// ===== Modo Oscuro =====
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    saveToLocalStorage('darkMode', isDarkMode);
    updateDarkModeIcon();
}

function updateDarkModeIcon() {
    const darkModeButtons = document.querySelectorAll('.dark-mode-toggle');
    const isDarkMode = document.body.classList.contains('dark-mode');
    darkModeButtons.forEach(btn => {
        btn.textContent = isDarkMode ? '☀️' : '🌙';
    });
}

// ===== Catálogo de Productos =====
function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card" data-category="${product.category}">
            <div class="product-image">${product.icon}</div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="btn-primary btn-block" onclick="addToCart(${product.id})">
                        Agregar al Carrito
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function filterProducts() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase();
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const productName = card.querySelector('.product-name').textContent.toLowerCase();
        if (productName.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function filterByCategory(category) {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// ===== Carrito =====
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            icon: product.icon,
            quantity: 1
        });
    }
    
    saveToLocalStorage('cart', cart);
    updateCartBadge();
    alert(`${product.name} agregado al carrito`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveToLocalStorage('cart', cart);
    loadCart();
    updateCartBadge();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    saveToLocalStorage('cart', cart);
    loadCart();
}

function updateCartBadge() {
    const badges = document.querySelectorAll('#cartBadge');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    badges.forEach(badge => {
        badge.textContent = totalItems;
    });
}

function loadCart() {
    const cartItems = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.parentElement.style.display = 'none';
        if (emptyCart) emptyCart.style.display = 'block';
        return;
    }
    
    cartItems.parentElement.style.display = 'grid';
    if (emptyCart) emptyCart.style.display = 'none';
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">${item.icon}</div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>Precio unitario: $${item.price.toFixed(2)}</p>
                <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Eliminar</button>
            </div>
        </div>
    `).join('');
    
    updateCartSummary();
    updateCartBadge();
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 10.00 : 0;
    const total = subtotal + shipping;
    
    const subtotalEl = document.getElementById('subtotal');
    const shippingEl = document.getElementById('shipping');
    const totalEl = document.getElementById('total');
    
    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (shippingEl) shippingEl.textContent = `$${shipping.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 10;
    
    // Crear nuevo pedido
    const newOrder = {
        id: `ORD-${String(orders.length + 1).padStart(3, '0')}`,
        date: new Date().toISOString().split('T')[0],
        status: "preparando",
        items: cart.map(item => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price
        })),
        total: total
    };
    
    orders.push(newOrder);
    
    // Limpiar carrito
    cart = [];
    saveToLocalStorage('cart', cart);
    
    alert('¡Pedido realizado con éxito! Puedes ver el estado en Seguimiento.');
    window.location.href = 'seguimiento.html';
}

// ===== Seguimiento de Pedidos =====
function loadOrders() {
    const ordersList = document.getElementById('ordersList');
    const noOrders = document.getElementById('noOrders');
    
    if (!ordersList) return;
    
    if (orders.length === 0) {
        ordersList.style.display = 'none';
        if (noOrders) noOrders.style.display = 'block';
        return;
    }
    
    ordersList.style.display = 'block';
    if (noOrders) noOrders.style.display = 'none';
    
    ordersList.innerHTML = orders.map(order => `
        <div class="order-card" data-status="${order.status}">
            <div class="order-header">
                <div>
                    <div class="order-number">Pedido #${order.id}</div>
                    <div class="order-date">${formatDate(order.date)}</div>
                </div>
                <div class="order-status ${order.status}">
                    ${getStatusText(order.status)}
                </div>
            </div>
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item">
                        <span>${item.name} (x${item.quantity})</span>
                        <span>$${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                `).join('')}
            </div>
            <div class="order-total">
                <span>Total:</span>
                <span>$${order.total.toFixed(2)}</span>
            </div>
        </div>
    `).join('');
}

function filterOrders(status) {
    const filterBtns = document.querySelectorAll('.order-filters .filter-btn');
    filterBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    const orderCards = document.querySelectorAll('.order-card');
    orderCards.forEach(card => {
        if (status === 'all' || card.dataset.status === status) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function getStatusText(status) {
    const statusMap = {
        'preparando': '⏳ Preparando',
        'en-camino': '🚚 En Camino',
        'entregado': '✅ Entregado'
    };
    return statusMap[status] || status;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

// ===== Perfil =====
function loadProfile() {
    const user = getFromLocalStorage('currentUser');
    if (!user) return;
    
    // Cargar datos del usuario
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const address = document.getElementById('address');
    const city = document.getElementById('city');
    const postalCode = document.getElementById('postalCode');
    const country = document.getElementById('country');
    
    if (firstName) firstName.value = user.firstName || '';
    if (lastName) lastName.value = user.lastName || '';
    if (email) email.value = user.email || '';
    if (phone) phone.value = user.phone || '';
    if (address) address.value = user.address || '';
    if (city) city.value = user.city || '';
    if (postalCode) postalCode.value = user.postalCode || '';
    if (country) country.value = user.country || '';
    
    // Actualizar estadísticas
    const totalOrders = document.getElementById('totalOrders');
    const totalSpent = document.getElementById('totalSpent');
    
    if (totalOrders) totalOrders.textContent = orders.length;
    if (totalSpent) {
        const spent = orders.reduce((sum, order) => sum + order.total, 0);
        totalSpent.textContent = `$${spent.toFixed(2)}`;
    }
}
