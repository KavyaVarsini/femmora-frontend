// Product Data (Prices in Indian Rupees - ₹, modeled after everyday Indian fashion stores like Myntra)
const PRODUCTS = [
    // Dresses
    { id: 1, name: 'Red Flared Maxi Dress', price: 1899, mrp: 3999, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80', category: 'Dresses', inStock: true },
    { id: 5, name: 'Plum Off-Shoulder Bodycon Dress', price: 1499, mrp: 2999, image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&auto=format&fit=crop&q=80', category: 'Dresses', inStock: true },
    { id: 6, name: 'Denim Button-Down Shirt Dress', price: 1199, mrp: 2299, image: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800&auto=format&fit=crop&q=80', category: 'Dresses', inStock: true },
    { id: 9, name: 'White Off-Shoulder Mini Dress', price: 999, mrp: 1999, image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&auto=format&fit=crop&q=80', category: 'Dresses', inStock: true },
    { id: 4, name: 'Beige Crochet Knit Dress', price: 1099, mrp: 2199, image: 'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800&auto=format&fit=crop&q=80', category: 'Dresses', inStock: true },

    // Tops
    { id: 2, name: 'Black Printed Crewneck T-Shirt', price: 449, mrp: 899, image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop&q=80', category: 'Tops', inStock: true },
    { id: 7, name: 'Sage Green Cotton Basic Tee', price: 499, mrp: 999, image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&auto=format&fit=crop&q=80', category: 'Tops', inStock: true },
    { id: 10, name: 'Black Graphic Crop Top', price: 549, mrp: 1099, image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&auto=format&fit=crop&q=80', category: 'Tops', inStock: true },
    { id: 11, name: 'Beige Crochet Fringe Poncho', price: 899, mrp: 1799, image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&auto=format&fit=crop&q=80', category: 'Tops', inStock: true },

    // Jackets & Coats
    { id: 3, name: 'Black Faux-Leather Biker Jacket', price: 1799, mrp: 3599, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80', category: 'Jackets', inStock: true },
    { id: 8, name: 'Camel Double-Breasted Wool Coat', price: 2299, mrp: 4599, image: 'https://i.pinimg.com/736x/e2/10/d8/e210d871259f0735ab897a83296d10e6.jpg', category: 'Jackets', inStock: true },
    { id: 12, name: 'Light Blue Sherpa Denim Jacket', price: 1599, mrp: 3199, image: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=800&auto=format&fit=crop&q=80', category: 'Jackets', inStock: true },
    { id: 13, name: 'Green Checked Longline Shacket', price: 1399, mrp: 2799, image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&auto=format&fit=crop&q=80', category: 'Jackets', inStock: true },
    { id: 14, name: 'Pastel Blue Longline Trench Coat', price: 2199, mrp: 4299, image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=80', category: 'Jackets', inStock: true },

    // Bottoms
    { id: 15, name: 'Patched Distressed Boyfriend Jeans', price: 1199, mrp: 2399, image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&auto=format&fit=crop&q=80', category: 'Bottoms', inStock: true },
    { id: 16, name: 'Black Pleated Mini Skirt', price: 699, mrp: 1399, image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=800&auto=format&fit=crop&q=80', category: 'Bottoms', inStock: true },
];

// Calculate discount percentage from MRP
function getDiscountPercent(price, mrp) {
    if (!mrp || mrp <= price) return 0;
    return Math.round(((mrp - price) / mrp) * 100);
}

// Format Indian Rupee amount
function formatINR(amount) {
    return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

// Reusable Product Card Renderer
function renderProductCard(product, compact = false) {
    const discount = getDiscountPercent(product.price, product.mrp);
    return `
        <div class="${compact ? 'col-md-6 col-lg-3' : 'col-md-6 col-lg-4 col-xl-3'} mb-4">
            <div class="premium-card d-flex flex-column">
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
                    ${discount > 0 ? `<div class="product-badge">${discount}% OFF</div>` : ''}
                    <button class="wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}" data-product-id="${product.id}">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
                <div class="${compact ? 'p-3' : 'p-3 p-xl-4'} d-flex flex-column flex-grow-1">
                    ${compact ? '' : `<p class="product-category mb-1">${product.category}</p>`}
                    <h${compact ? '6' : '5'} class="product-title mb-2">${product.name}</h${compact ? '6' : '5'}>
                    <div class="mt-auto">
                        <div class="d-flex align-items-baseline flex-wrap gap-2 mb-3">
                            <span class="product-price ${compact ? 'fs-6' : ''}">${formatINR(product.price)}</span>
                            ${product.mrp && product.mrp > product.price ? `<span class="product-mrp">${formatINR(product.mrp)}</span>` : ''}
                            ${discount > 0 ? `<span class="product-discount">(${discount}% off)</span>` : ''}
                        </div>
                        <button class="btn-premium btn-sm w-100" data-product-id="${product.id}">Add to Cart</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// State Management
let state = {
    darkMode: localStorage.getItem('darkMode') === 'true',
    currentUser: JSON.parse(localStorage.getItem('currentUser')) || null,
    currentPage: 'home',
    cart: JSON.parse(localStorage.getItem('cart')) || [],
    wishlist: JSON.parse(localStorage.getItem('wishlist')) || [],
    orders: JSON.parse(localStorage.getItem('orders')) || [],
    searchQuery: '',
    selectedCategory: 'all'
};

// Initialize App
function init() {
    // Apply saved dark mode
    if (state.darkMode) {
        document.body.classList.add('dark-mode');
        document.body.classList.remove('light-mode');
        document.getElementById('dark-mode-icon').className = 'fas fa-sun';
    }

    // Load user-specific data if logged in
    if (state.currentUser) {
        loadUserData();
        updateUserActions(true);
    } else {
        updateUserActions(false);
    }

    // Render initial page
    renderPage();
    setupEventListeners();
}

// Load user data
function loadUserData() {
    if (!state.currentUser) return;
    
    const userCart = JSON.parse(localStorage.getItem(`cart_${state.currentUser.username}`)) || [];
    const userWishlist = JSON.parse(localStorage.getItem(`wishlist_${state.currentUser.username}`)) || [];
    const userOrders = JSON.parse(localStorage.getItem(`orders_${state.currentUser.username}`)) || [];
    
    state.cart = userCart;
    state.wishlist = userWishlist;
    state.orders = userOrders;
}

// Save user data
function saveUserData() {
    if (!state.currentUser) return;
    
    localStorage.setItem(`cart_${state.currentUser.username}`, JSON.stringify(state.cart));
    localStorage.setItem(`wishlist_${state.currentUser.username}`, JSON.stringify(state.wishlist));
    localStorage.setItem(`orders_${state.currentUser.username}`, JSON.stringify(state.orders));
}

// Update user actions in navbar
function updateUserActions(isLoggedIn) {
    const userActions = document.getElementById('user-actions');
    
    if (isLoggedIn) {
        userActions.innerHTML = `
            <div class="position-relative me-3">
                <button class="btn btn-outline-secondary position-relative" data-page="cart">
                    <i class="fas fa-shopping-bag"></i>
                    ${state.cart.length > 0 ? `<span class="cart-badge">${state.cart.length}</span>` : ''}
                </button>
            </div>
            <div class="position-relative me-3">
                <button class="btn btn-outline-secondary position-relative" data-page="wishlist">
                    <i class="fas fa-heart"></i>
                    ${state.wishlist.length > 0 ? `<span class="wishlist-badge">${state.wishlist.length}</span>` : ''}
                </button>
            </div>
            <div class="dropdown">
                <button class="btn btn-premium dropdown-toggle" type="button" data-bs-toggle="dropdown">
                    <i class="fas fa-user me-2"></i>${state.currentUser.username}
                </button>
                <ul class="dropdown-menu">
                    <li><a class="dropdown-item" href="#" data-page="dashboard"><i class="fas fa-tachometer-alt me-2"></i>Dashboard</a></li>
                    <li><a class="dropdown-item" href="#" data-page="orders"><i class="fas fa-box me-2"></i>Orders</a></li>
                    <li><hr class="dropdown-divider"></li>
                    <li><a class="dropdown-item text-danger" href="#" id="logout-btn"><i class="fas fa-sign-out-alt me-2"></i>Logout</a></li>
                </ul>
            </div>
        `;
    } else {
        userActions.innerHTML = `
            <button class="btn-premium" id="login-btn">Sign In</button>
        `;
    }
}

// Show toast notification
function showToast(message, type = 'success') {
    const toastContainer = document.getElementById('toast-container');
    
    // Create toast
    const toast = document.createElement('div');
    toast.className = 'toast premium-toast';
    toast.innerHTML = `
        <div class="toast-header">
            <strong class="me-auto">${type === 'success' ? 'Success' : 'Error'}</strong>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="toast"></button>
        </div>
        <div class="toast-body bg-white dark-mode:bg-dark">
            ${message}
        </div>
    `;
    
    // Add to container
    toastContainer.appendChild(toast);
    
    // Initialize Bootstrap toast
    const bsToast = new bootstrap.Toast(toast, { autohide: true, delay: 3000 });
    bsToast.show();
    
    // Remove from DOM after hide
    toast.addEventListener('hidden.bs.toast', function () {
        toast.remove();
    });
}

// Toggle dark mode
function toggleDarkMode() {
    state.darkMode = !state.darkMode;
    localStorage.setItem('darkMode', state.darkMode);
    
    if (state.darkMode) {
        document.body.classList.add('dark-mode');
        document.body.classList.remove('light-mode');
        document.getElementById('dark-mode-icon').className = 'fas fa-sun';
    } else {
        document.body.classList.add('light-mode');
        document.body.classList.remove('dark-mode');
        document.getElementById('dark-mode-icon').className = 'fas fa-moon';
    }
}

// Show auth modal
function showAuthModal() {
    const authModal = new bootstrap.Modal(document.getElementById('authModal'));
    document.getElementById('login-tab').click();
    authModal.show();
}

// Handle authentication
function handleAuth(e) {
    e.preventDefault();
    
    const username = document.getElementById('authUsername').value.trim();
    const password = document.getElementById('authPassword').value;
    const email = document.getElementById('authEmail').value.trim();
    
    if (!username || !password) {
        showToast('Please fill in all fields', 'error');
        return;
    }
    
    const authModal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
    
    try {
        if (document.getElementById('login-tab').classList.contains('active')) {
            // Login
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const user = users.find(u => u.username === username && u.password === password);
            
            if (user) {
                state.currentUser = user;
                localStorage.setItem('currentUser', JSON.stringify(user));
                loadUserData();
                updateUserActions(true);
                authModal.hide();
                showToast('Welcome back to Femmora!');
                renderPage();
            } else {
                showToast('Invalid credentials', 'error');
            }
        } else {
            // Signup
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            
            if (users.find(u => u.username === username)) {
                showToast('Username already exists', 'error');
                return;
            }
            
            if (!email || !email.includes('@')) {
                showToast('Please enter a valid email', 'error');
                return;
            }
            
            const newUser = { username, password, email };
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            state.currentUser = newUser;
            localStorage.setItem('currentUser', JSON.stringify(newUser));
            updateUserActions(true);
            authModal.hide();
            showToast('Welcome to Femmora! Your account has been created.');
            renderPage();
        }
    } catch (error) {
        console.error('Auth error:', error);
        showToast('An error occurred. Please try again.', 'error');
    }
}

// Add to cart
function addToCart(product) {
    if (!state.currentUser) {
        showAuthModal();
        return;
    }
    
    const existingItem = state.cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
        state.cart.push({ ...product, quantity: 1, addedAt: Date.now() });
    }
    
    saveUserData();
    updateUserActions(true);
    showToast(`${product.name} added to your cart`);
    
    if (state.currentPage === 'cart') {
        renderPage();
    }
}

// Remove from cart
function removeFromCart(index) {
    state.cart.splice(index, 1);
    saveUserData();
    updateUserActions(true);
    showToast('Item removed from cart');
    renderPage();
}

// Update cart quantity
function updateCartQuantity(index, change) {
    const newQuantity = (state.cart[index].quantity || 1) + change;
    
    if (newQuantity < 1) {
        removeFromCart(index);
        return;
    }
    
    state.cart[index].quantity = newQuantity;
    saveUserData();
    renderPage();
}

// Toggle wishlist
function toggleWishlist(product) {
    if (!state.currentUser) {
        showAuthModal();
        return;
    }
    
    const index = state.wishlist.findIndex(item => item.id === product.id);
    
    if (index > -1) {
        state.wishlist.splice(index, 1);
        showToast('Removed from wishlist');
    } else {
        state.wishlist.push(product);
        showToast('Added to wishlist!');
    }
    
    saveUserData();
    updateUserActions(true);
    
    if (state.currentPage === 'wishlist') {
        renderPage();
    }
}

// Check if product is in wishlist
function isInWishlist(productId) {
    return state.wishlist.some(item => item.id === productId);
}

// Place order
function placeOrder() {
    if (state.cart.length === 0) {
        showToast('Your cart is empty', 'error');
        return;
    }
    
    const newOrder = {
        id: `ORD-${Date.now()}`,
        items: [...state.cart],
        total: state.cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0),
        date: new Date().toISOString(),
        status: 'Processing'
    };
    
    state.orders.unshift(newOrder);
    state.cart = [];
    saveUserData();
    updateUserActions(true);
    state.currentPage = 'orders';
    showToast('Order placed successfully!');
    renderPage();
}

// Filter products
function getFilteredProducts() {
    let filtered = PRODUCTS;
    
    if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase();
        filtered = filtered.filter(product => 
            product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        );
    }
    
    if (state.selectedCategory !== 'all') {
        filtered = filtered.filter(product => 
            product.category.toLowerCase() === state.selectedCategory.toLowerCase()
        );
    }
    
    return filtered;
}

// Render page
function renderPage() {
    const pageContent = document.getElementById('page-content');
    
    switch (state.currentPage) {
        case 'home':
            renderHomePage();
            break;
        case 'shop':
            renderShopPage();
            break;
        case 'dashboard':
            if (state.currentUser) {
                renderDashboardPage();
            } else {
                state.currentPage = 'home';
                renderHomePage();
            }
            break;
        case 'cart':
            renderCartPage();
            break;
        case 'wishlist':
            renderWishlistPage();
            break;
        case 'orders':
            renderOrdersPage();
            break;
        default:
            renderHomePage();
    }
    
    // Update active nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.dataset.page === state.currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Render Home Page
function renderHomePage() {
    const filteredProducts = getFilteredProducts();
    
    document.getElementById('page-content').innerHTML = `
        <div class="row mb-5">
            <div class="col-12">
                <h2 class="premium-heading mb-4">Featured Collection</h2>
                <p class="text-muted mb-4">Curated selection of our most premium pieces</p>
            </div>
        </div>
        
        ${state.searchQuery ? `
            <div class="row mb-4">
                <div class="col-12">
                    <h4>Search Results for "${state.searchQuery}"</h4>
                    <p class="text-muted">${filteredProducts.length} items found</p>
                </div>
            </div>
        ` : ''}
        
        <div class="row">
            ${filteredProducts.length === 0 ? `
                <div class="col-12">
                    <div class="empty-state">
                        <i class="fas fa-search empty-state-icon"></i>
                        <h4 class="mb-3">No products found</h4>
                        <p class="text-muted mb-4">Try adjusting your search or filter</p>
                        <button class="btn-premium" id="clear-search-btn">Clear Search</button>
                    </div>
                </div>
            ` : filteredProducts.map(product => renderProductCard(product)).join('')}
        </div>
    `;
}

// Render Shop Page
function renderShopPage() {
    const filteredProducts = getFilteredProducts();
    
    document.getElementById('page-content').innerHTML = `
        <div class="row mb-5">
            <div class="col-12">
                <h2 class="premium-heading mb-4">Our Collection</h2>
                <p class="text-muted mb-4">Browse our premium fashion collection</p>
            </div>
        </div>
        
        <div class="row mb-5">
            <div class="col-12 d-flex flex-wrap justify-content-between align-items-center gap-3">
                <div class="category-filter mb-0">
                    <button class="category-btn ${state.selectedCategory === 'all' ? 'active' : ''}" data-category="all">All</button>
                    <button class="category-btn ${state.selectedCategory === 'dresses' ? 'active' : ''}" data-category="dresses">Dresses</button>
                    <button class="category-btn ${state.selectedCategory === 'tops' ? 'active' : ''}" data-category="tops">Tops</button>
                    <button class="category-btn ${state.selectedCategory === 'jackets' ? 'active' : ''}" data-category="jackets">Jackets</button>
                    <button class="category-btn ${state.selectedCategory === 'bottoms' ? 'active' : ''}" data-category="bottoms">Bottoms</button>
                </div>
                <p class="text-muted mb-0">${filteredProducts.length} items</p>
            </div>
        </div>
        
        <div class="row">
            ${filteredProducts.length === 0 ? `
                <div class="col-12">
                    <div class="empty-state">
                        <i class="fas fa-search empty-state-icon"></i>
                        <h4 class="mb-3">No products found</h4>
                        <p class="text-muted mb-4">Try adjusting your search or filter</p>
                        <button class="btn-premium" id="clear-search-btn">Clear Search</button>
                    </div>
                </div>
            ` : filteredProducts.map(product => renderProductCard(product)).join('')}
        </div>
    `;
}

// Render Dashboard Page
function renderDashboardPage() {
    const cartTotal = state.cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
    const wishlistTotal = state.wishlist.reduce((sum, item) => sum + item.price, 0);
    const ordersTotal = state.orders.reduce((sum, order) => sum + order.total, 0);
    
    document.getElementById('page-content').innerHTML = `
        <div class="row mb-5">
            <div class="col-12">
                <h2 class="premium-heading mb-1">Welcome, ${state.currentUser.username}</h2>
                <p class="text-muted">Your fashion dashboard</p>
            </div>
        </div>
        
        <div class="row mb-5">
            <div class="col-md-4 mb-4">
                <div class="dashboard-card" data-page="cart">
                    <div class="dashboard-icon">
                        <i class="fas fa-shopping-bag"></i>
                    </div>
                    <h4 class="dashboard-number">${state.cart.length}</h4>
                    <p class="text-muted mb-2">Items in Cart</p>
                    <p class="mb-0">Total: ₹${cartTotal.toLocaleString()}</p>
                </div>
            </div>
            <div class="col-md-4 mb-4">
                <div class="dashboard-card" data-page="wishlist">
                    <div class="dashboard-icon">
                        <i class="fas fa-heart"></i>
                    </div>
                    <h4 class="dashboard-number">${state.wishlist.length}</h4>
                    <p class="text-muted mb-2">Wishlisted Items</p>
                    <p class="mb-0">Total: ₹${wishlistTotal.toLocaleString()}</p>
                </div>
            </div>
            <div class="col-md-4 mb-4">
                <div class="dashboard-card" data-page="orders">
                    <div class="dashboard-icon">
                        <i class="fas fa-box"></i>
                    </div>
                    <h4 class="dashboard-number">${state.orders.length}</h4>
                    <p class="text-muted mb-2">Total Orders</p>
                    <p class="mb-0">Total: ₹${ordersTotal.toLocaleString()}</p>
                </div>
            </div>
        </div>
        
        <div class="row">
            <div class="col-12">
                <h3 class="premium-heading mb-4">Recently Viewed</h3>
                <div class="row">
                    ${PRODUCTS.slice(0, 4).map(product => renderProductCard(product, true)).join('')}
                </div>
            </div>
        </div>
    `;
}

// Render Cart Page
function renderCartPage() {
    const cartTotal = state.cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
    const shipping = cartTotal >= 999 ? 0 : 79;
    const tax = Math.round(cartTotal * 0.05);
    const grandTotal = cartTotal + shipping + tax;
    
    document.getElementById('page-content').innerHTML = `
        <div class="row mb-5">
            <div class="col-12">
                <h2 class="premium-heading mb-1">Shopping Cart</h2>
                <p class="text-muted">${state.cart.length} items in your cart</p>
            </div>
        </div>
        
        ${state.cart.length === 0 ? `
            <div class="row">
                <div class="col-12">
                    <div class="empty-state">
                        <i class="fas fa-shopping-bag empty-state-icon"></i>
                        <h4 class="mb-3">Your cart is empty</h4>
                        <p class="text-muted mb-4">Add some premium fashion pieces to get started</p>
                        <button class="btn-premium" data-page="shop">Browse Collection</button>
                    </div>
                </div>
            </div>
        ` : `
            <div class="row">
                <div class="col-lg-8">
                    ${state.cart.map((item, index) => `
                        <div class="cart-item">
                            <div class="row align-items-center">
                                <div class="col-md-3 mb-3 mb-md-0">
                                    <img src="${item.image}" alt="${item.name}" class="img-fluid rounded">
                                </div>
                                <div class="col-md-5 mb-3 mb-md-0">
                                    <h5 class="mb-2">${item.name}</h5>
                                    <p class="product-category mb-3">${item.category}</p>
                                    <p class="product-price mb-0">₹${item.price.toLocaleString()}</p>
                                </div>
                                <div class="col-md-2 mb-3 mb-md-0">
                                    <div class="quantity-control">
                                        <button class="quantity-btn" data-index="${index}" data-change="-1">-</button>
                                        <span class="fw-bold">${item.quantity || 1}</span>
                                        <button class="quantity-btn" data-index="${index}" data-change="1">+</button>
                                    </div>
                                </div>
                                <div class="col-md-2 text-end">
                                    <button class="btn btn-outline-danger btn-sm" data-index="${index}">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="col-lg-4">
                    <div class="premium-card p-4">
                        <h4 class="mb-4">Order Summary</h4>
                        <div class="d-flex justify-content-between mb-2">
                            <span>Subtotal</span>
                            <span>${formatINR(cartTotal)}</span>
                        </div>
                        <div class="d-flex justify-content-between mb-2">
                            <span>Shipping ${shipping === 0 ? '<small class="text-success">(Free over ₹999)</small>' : ''}</span>
                            <span>${shipping === 0 ? '<span class="text-success fw-semibold">FREE</span>' : formatINR(shipping)}</span>
                        </div>
                        <div class="d-flex justify-content-between mb-2">
                            <span>Tax (GST 5%)</span>
                            <span>${formatINR(tax)}</span>
                        </div>
                        <hr class="my-3">
                        <div class="d-flex justify-content-between mb-4">
                            <span class="fw-bold">Total</span>
                            <span class="product-price fs-4">${formatINR(grandTotal)}</span>
                        </div>
                        <button class="btn-premium w-100 py-3 mb-3" id="place-order-btn">Place Order</button>
                        <button class="btn-premium-outline w-100" data-page="shop">Continue Shopping</button>
                    </div>
                </div>
            </div>
        `}
    `;
}

// Render Wishlist Page
function renderWishlistPage() {
    document.getElementById('page-content').innerHTML = `
        <div class="row mb-5">
            <div class="col-12">
                <h2 class="premium-heading mb-1">My Wishlist</h2>
                <p class="text-muted">${state.wishlist.length} saved items</p>
            </div>
        </div>
        
        ${state.wishlist.length === 0 ? `
            <div class="row">
                <div class="col-12">
                    <div class="empty-state">
                        <i class="fas fa-heart empty-state-icon"></i>
                        <h4 class="mb-3">Your wishlist is empty</h4>
                        <p class="text-muted mb-4">Save your favorite items for later</p>
                        <button class="btn-premium" data-page="shop">Browse Collection</button>
                    </div>
                </div>
            </div>
        ` : `
            <div class="row">
                ${state.wishlist.map(product => renderProductCard(product)).join('')}
            </div>
        `}
    `;
}

// Render Orders Page
function renderOrdersPage() {
    document.getElementById('page-content').innerHTML = `
        <div class="row mb-5">
            <div class="col-12">
                <h2 class="premium-heading mb-1">My Orders</h2>
                <p class="text-muted">${state.orders.length} total orders</p>
            </div>
        </div>
        
        ${state.orders.length === 0 ? `
            <div class="row">
                <div class="col-12">
                    <div class="empty-state">
                        <i class="fas fa-box empty-state-icon"></i>
                        <h4 class="mb-3">No orders yet</h4>
                        <p class="text-muted mb-4">Your order history will appear here</p>
                        <button class="btn-premium" data-page="shop">Start Shopping</button>
                    </div>
                </div>
            </div>
        ` : `
            <div class="row">
                <div class="col-12">
                    ${state.orders.map(order => `
                        <div class="order-card">
                            <div class="row align-items-center mb-4">
                                <div class="col-md-6">
                                    <h4 class="mb-2">Order ${order.id}</h4>
                                    <p class="text-muted mb-0">${new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                </div>
                                <div class="col-md-6 text-md-end">
                                    <span class="order-status status-${order.status.toLowerCase()}">${order.status}</span>
                                    <button class="btn btn-outline-danger btn-sm ms-3" data-order-id="${order.id}">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                            
                            <div class="row mb-3">
                                ${order.items.slice(0, 2).map(item => `
                                    <div class="col-6 col-md-3 mb-3">
                                        <div class="d-flex align-items-center">
                                            <img src="${item.image}" alt="${item.name}" class="img-fluid rounded me-3" style="width: 60px; height: 60px; object-fit: cover;">
                                            <div>
                                                <p class="mb-0 small">${item.name}</p>
                                                <p class="mb-0 text-muted small">Qty: ${item.quantity || 1}</p>
                                            </div>
                                        </div>
                                    </div>
                                `).join('')}
                                ${order.items.length > 2 ? `
                                    <div class="col-6 col-md-3 mb-3">
                                        <div class="d-flex align-items-center justify-content-center h-100">
                                            <span class="text-muted">+${order.items.length - 2} more items</span>
                                        </div>
                                    </div>
                                ` : ''}
                            </div>
                            
                            <div class="d-flex justify-content-between align-items-center">
                                <div>
                                    <p class="mb-0 text-muted">Total Amount</p>
                                    <h4 class="mb-0 product-price">₹${order.total.toLocaleString()}</h4>
                                </div>
                                <button class="btn-premium-outline">View Details</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `}
    `;
}

// Setup event listeners
function setupEventListeners() {
    // Dark mode toggle
    document.getElementById('dark-mode-toggle').addEventListener('click', toggleDarkMode);
    
    // Navigation
    document.addEventListener('click', (e) => {
        // Page navigation
        if (e.target.closest('[data-page]')) {
            e.preventDefault();
            const page = e.target.closest('[data-page]').dataset.page;
            state.currentPage = page;
            renderPage();
        }
        
        // Category filter
        if (e.target.closest('[data-category]')) {
            const category = e.target.closest('[data-category]').dataset.category;
            state.selectedCategory = category;
            renderPage();
        }
        
        // Product actions
        if (e.target.closest('.wishlist-btn')) {
            const productId = parseInt(e.target.closest('.wishlist-btn').dataset.productId);
            const product = PRODUCTS.find(p => p.id === productId);
            if (product) toggleWishlist(product);
        }
        
        if (e.target.closest('.btn-premium[data-product-id]')) {
            const productId = parseInt(e.target.closest('.btn-premium').dataset.productId);
            const product = PRODUCTS.find(p => p.id === productId);
            if (product) addToCart(product);
        }
        
        if (e.target.closest('.btn-outline-danger[data-index]')) {
            const index = parseInt(e.target.closest('.btn-outline-danger').dataset.index);
            removeFromCart(index);
        }
        
        if (e.target.closest('.quantity-btn')) {
            const index = parseInt(e.target.closest('.quantity-btn').dataset.index);
            const change = parseInt(e.target.closest('.quantity-btn').dataset.change);
            updateCartQuantity(index, change);
        }
        
        if (e.target.closest('#place-order-btn')) {
            placeOrder();
        }
        
        if (e.target.closest('.btn-outline-danger[data-order-id]')) {
            const orderId = e.target.closest('.btn-outline-danger').dataset.orderId;
            state.orders = state.orders.filter(order => order.id !== orderId);
            saveUserData();
            showToast('Order deleted');
            renderPage();
        }
        
        if (e.target.closest('#clear-search-btn')) {
            state.searchQuery = '';
            state.selectedCategory = 'all';
            renderPage();
        }
    });
    
    // Search functionality
    document.getElementById('search-input')?.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        document.getElementById('clear-search').classList.toggle('d-none', !state.searchQuery);
        renderPage();
    });
    
    document.getElementById('clear-search')?.addEventListener('click', () => {
        state.searchQuery = '';
        document.getElementById('search-input').value = '';
        document.getElementById('clear-search').classList.add('d-none');
        renderPage();
    });
    
    // Logo click
    document.getElementById('logo').addEventListener('click', (e) => {
        e.preventDefault();
        state.currentPage = 'home';
        state.searchQuery = '';
        state.selectedCategory = 'all';
        renderPage();
    });
    
    // Auth modal
    document.getElementById('login-btn')?.addEventListener('click', () => {
        const authModal = new bootstrap.Modal(document.getElementById('authModal'));
        document.getElementById('login-tab').click();
        authModal.show();
    });
    
    // Auth tabs
    document.getElementById('login-tab').addEventListener('click', () => {
        document.getElementById('emailField').classList.add('d-none');
        document.getElementById('authForm').querySelector('button').textContent = 'Sign In';
    });
    
    document.getElementById('signup-tab').addEventListener('click', () => {
        document.getElementById('emailField').classList.remove('d-none');
        document.getElementById('authForm').querySelector('button').textContent = 'Create Account';
    });
    
    // Auth form
    document.getElementById('authForm').addEventListener('submit', handleAuth);
    
    // Logout
    document.addEventListener('click', (e) => {
        if (e.target.closest('#logout-btn')) {
            e.preventDefault();
            state.currentUser = null;
            localStorage.removeItem('currentUser');
            state.currentPage = 'home';
            state.cart = [];
            state.wishlist = [];
            state.orders = [];
            updateUserActions(false);
            showToast('Logged out successfully');
            renderPage();
        }
    });
    
    // Dashboard card clicks
    document.addEventListener('click', (e) => {
        if (e.target.closest('.dashboard-card')) {
            const page = e.target.closest('.dashboard-card').dataset.page;
            state.currentPage = page;
            renderPage();
        }
    });
}

// Initialize the app
document.addEventListener('DOMContentLoaded', init);