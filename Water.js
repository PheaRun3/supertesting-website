// Product data
const products = [
    {
        id: 1,
        name: "BOLDFIT Steel Pro 750ml",
        description: "Premium stainless steel water bottle with double-wall insulation. Perfect for gym and outdoor activities.",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMGJvdHRsZSUyMHN0YWlubGVzcyUyMHN0ZWVsfGVufDF8fHx8MTc1NzA0MjE0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
        features: ["BPA Free", "24hr Cold", "12hr Hot", "Leak Proof"],
        specifications: {
            capacity: "750ml",
            material: "Stainless Steel 316L",
            weight: "420g",
            dimensions: "25cm x 7.5cm"
        }
    },
    {
        id: 2,
        name: "BOLDFIT Sport Max 1L",
        description: "Large capacity sports bottle with ergonomic design and easy-grip surface for intense workouts.",
        price: 24.99,
        image: "https://images.unsplash.com/photo-1720867181012-db0fd86d80fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjB3YXRlciUyMGJvdHRsZSUyMGJsYWNrfGVufDF8fHx8MTc1Njk4OTE5N3ww&ixlib=rb-4.1.0&q=80&w=1080",
        features: ["BPA Free", "Easy Grip", "Wide Mouth", "Dishwasher Safe"],
        specifications: {
            capacity: "1000ml",
            material: "Tritan Plastic",
            weight: "180g",
            dimensions: "27cm x 8cm"
        }
    },
    {
        id: 3,
        name: "BOLDFIT Glass Pure 500ml",
        description: "Elegant borosilicate glass bottle with protective silicone sleeve. Perfect for home and office use.",
        price: 19.99,
        image: "https://images.unsplash.com/photo-1559839914-17aae19cec71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbGFzcyUyMHdhdGVyJTIwYm90dGxlfGVufDF8fHx8MTc1NzAzODM0M3ww&ixlib=rb-4.1.0&q=80&w=1080",
        features: ["100% Glass", "Silicone Sleeve", "Easy Clean", "Pure Taste"],
        specifications: {
            capacity: "500ml",
            material: "Borosilicate Glass",
            weight: "320g",
            dimensions: "22cm x 6.5cm"
        }
    },
    {
        id: 4,
        name: "BOLDFIT Thermal Elite 600ml",
        description: "Advanced thermal technology keeps beverages at perfect temperature. Premium finish with matte coating.",
        price: 34.99,
        image: "https://images.unsplash.com/photo-1683383795554-c23ae70adfc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3YXRlciUyMGJvdHRsZSUyMGJsYWNrfGVufDF8fHx8MTc1NzA2MTYwOXww&ixlib=rb-4.1.0&q=80&w=1080",
        features: ["Vacuum Sealed", "Copper Lining", "Matte Finish", "Premium Grade"],
        specifications: {
            capacity: "600ml",
            material: "Stainless Steel 304",
            weight: "380g",
            dimensions: "24cm x 7cm"
        }
    }
];

// Application state
let cart = JSON.parse(localStorage.getItem('boldfit-cart')) || [];
let user = JSON.parse(localStorage.getItem('boldfit-user')) || null;

// DOM elements
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const closeCartBtn = document.getElementById('closeCartBtn');
const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');
const closeLoginBtn = document.getElementById('closeLoginBtn');
const productModal = document.getElementById('productModal');
const closeProductBtn = document.getElementById('closeProductBtn');
const productsGrid = document.getElementById('productsGrid');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const clearCartBtn = document.getElementById('clearCartBtn');
const contactForm = document.getElementById('contactForm');
const loginForm = document.getElementById('loginForm');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    updateCartUI();
    setupEventListeners();
    updateLoginButton();
});

// Event listeners
function setupEventListeners() {
    // Cart modal
    cartBtn.addEventListener('click', () => openModal(cartModal));
    closeCartBtn.addEventListener('click', () => closeModal(cartModal));
    
    // Login modal
    loginBtn.addEventListener('click', () => openModal(loginModal));
    closeLoginBtn.addEventListener('click', () => closeModal(loginModal));
    
    // Product modal
    closeProductBtn.addEventListener('click', () => closeModal(productModal));
    
    // Cart actions
    checkoutBtn.addEventListener('click', handleCheckout);
    clearCartBtn.addEventListener('click', clearCart);
    
    // Forms
    contactForm.addEventListener('submit', handleContactForm);
    loginForm.addEventListener('submit', handleLogin);
    
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target);
        }
    });
}

// Modal functions
function openModal(modal) {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    if (modal === cartModal) {
        renderCartItems();
    }
}

function closeModal(modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Product rendering
function renderProducts() {
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn-icon" onclick="showProductDetails(${product.id})" title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-icon" onclick="toggleWishlist(${product.id})" title="Add to Wishlist">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Cart functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartUI();
    showNotification('Product added to cart!');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    renderCartItems();
}

function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        saveCart();
        updateCartUI();
        renderCartItems();
    }
}

function clearCart() {
    cart = [];
    saveCart();
    updateCartUI();
    renderCartItems();
    showNotification('Cart cleared!');
}

function saveCart() {
    localStorage.setItem('boldfit-cart', JSON.stringify(cart));
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCount.textContent = totalItems;
    cartTotal.textContent = total.toFixed(2);
    
    // Show/hide cart count badge
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
}

function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart" style="font-size: 3rem; color: #ccc; margin-bottom: 1rem;"></i>
                <p>Your cart is empty</p>
            </div>
        `;
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)} each</div>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                <span style="margin: 0 10px;">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                <button class="btn-icon" onclick="removeFromCart(${item.id})" style="margin-left: 10px; color: #dc3545;">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Product details modal
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modalTitle = document.getElementById('productModalTitle');
    const modalBody = document.getElementById('productModalBody');
    
    modalTitle.textContent = product.name;
    modalBody.innerHTML = `
        <div style="display: flex; gap: 20px; flex-wrap: wrap;">
            <div style="flex: 1; min-width: 200px;">
                <img src="${product.image}" alt="${product.name}" style="width: 100%; border-radius: 8px;">
            </div>
            <div style="flex: 1; min-width: 250px;">
                <p style="margin-bottom: 15px; color: #666;">${product.description}</p>
                <div style="font-size: 1.5rem; font-weight: bold; margin-bottom: 20px; color: #000;">$${product.price.toFixed(2)}</div>
                
                <h4 style="margin-bottom: 10px;">Features:</h4>
                <ul style="margin-bottom: 20px; color: #666;">
                    ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
                
                <h4 style="margin-bottom: 10px;">Specifications:</h4>
                <div style="color: #666; margin-bottom: 20px;">
                    <div><strong>Capacity:</strong> ${product.specifications.capacity}</div>
                    <div><strong>Material:</strong> ${product.specifications.material}</div>
                    <div><strong>Weight:</strong> ${product.specifications.weight}</div>
                    <div><strong>Dimensions:</strong> ${product.specifications.dimensions}</div>
                </div>
                
                <button class="btn btn-primary" onclick="addToCart(${product.id}); closeModal(productModal);">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        </div>
    `;
    
    openModal(productModal);
}

// Wishlist functionality
function toggleWishlist(productId) {
    // Simple wishlist toggle - in a real app, this would persist to localStorage
    const wishlist = JSON.parse(localStorage.getItem('boldfit-wishlist')) || [];
    const index = wishlist.indexOf(productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        showNotification('Removed from wishlist');
    } else {
        wishlist.push(productId);
        showNotification('Added to wishlist');
    }
    
    localStorage.setItem('boldfit-wishlist', JSON.stringify(wishlist));
}

// User authentication
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simple mock authentication
    if (email && password) {
        user = {
            email: email,
            name: email.split('@')[0],
            loginTime: new Date().toISOString()
        };
        
        localStorage.setItem('boldfit-user', JSON.stringify(user));
        updateLoginButton();
        closeModal(loginModal);
        showNotification(`Welcome back, ${user.name}!`);
        
        // Reset form
        document.getElementById('loginEmail').value = '';
        document.getElementById('loginPassword').value = '';
    }
}

function logout() {
    user = null;
    localStorage.removeItem('boldfit-user');
    updateLoginButton();
    showNotification('Logged out successfully');
}

function updateLoginButton() {
    if (user) {
        loginBtn.innerHTML = `<i class="fas fa-user"></i> ${user.name}`;
        loginBtn.onclick = logout;
    } else {
        loginBtn.innerHTML = '<i class="fas fa-user"></i>';
        loginBtn.onclick = () => openModal(loginModal);
    }
}

// Checkout
function handleCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Simple checkout simulation
    showNotification(`Order placed successfully! Total: $${total.toFixed(2)} for ${itemCount} items. Thank you for your purchase!`);
    
    clearCart();
    closeModal(cartModal);
}

// Contact form
function handleContactForm(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Simple form submission
    showNotification('Thank you for your message! We will get back to you soon.');
    
    // Reset form
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('subject').value = '';
    document.getElementById('message').value = '';
}

// Utility functions
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

function showNotification(message) {
    // Create and show a simple notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #000;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    `;
    notification.textContent = message;
    
    // Add animation keyframes
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Search functionality (basic implementation)
function searchProducts(query) {
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
    );
    
    // Re-render products with filtered results
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn-icon" onclick="showProductDetails(${product.id})" title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-icon" onclick="toggleWishlist(${product.id})" title="Add to Wishlist">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; color: #666;">No products found matching your search.</p>';
    }
}