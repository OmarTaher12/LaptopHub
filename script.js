// ============================================
// LAPTOP DATA
// ============================================
const laptops = [
    {
        id: 1,
        name: "MacBook Pro 16\" M3 Max",
        brand: "Apple",
        price: 3499,
        image: "Assets/Images/MacBook Pro 16.png",
        processor: "Apple M3 Max",
        ram: "36GB",
        storage: "1TB",
        display: "16.2-inch Liquid Retina XDR",
        graphics: "Apple M3 Max GPU",
        battery: "22 hours",
        weight: "2.16 kg"
    },
    {
        id: 2,
        name: "Dell XPS 15",
        brand: "Dell",
        price: 1899,
        image: "Assets/Images/Dell XPS 15.png",
        processor: "Intel Core i7-13700H",
        ram: "16GB",
        storage: "512GB",
        display: "15.6-inch FHD+",
        graphics: "NVIDIA RTX 4050",
        battery: "13 hours",
        weight: "1.86 kg"
    },
    {
        id: 3,
        name: "HP Spectre x360",
        brand: "HP",
        price: 1599,
        image: "Assets/Images/HP Spectre x360.png",
        processor: "Intel Core i7-1355U",
        ram: "16GB",
        storage: "1TB",
        display: "13.5-inch WUXGA+",
        graphics: "Intel Iris Xe",
        battery: "17 hours",
        weight: "1.38 kg"
    },
    {
        id: 4,
        name: "Lenovo ThinkPad X1 Carbon",
        brand: "Lenovo",
        price: 1799,
        image: "Assets/Images/Lenovo ThinkPad X1 Carbon.png",
        processor: "Intel Core i7-1365U",
        ram: "32GB",
        storage: "1TB",
        display: "14-inch WUXGA",
        graphics: "Intel Iris Xe",
        battery: "15 hours",
        weight: "1.12 kg"
    },
    {
        id: 5,
        name: "ASUS ROG Zephyrus G14",
        brand: "ASUS",
        price: 1999,
        image: "Assets/Images/ASUS ROG Zephyrus G14.png",
        processor: "AMD Ryzen 9 7940HS",
        ram: "32GB",
        storage: "1TB",
        display: "14-inch QHD+ 120Hz",
        graphics: "NVIDIA RTX 4060",
        battery: "10 hours",
        weight: "1.65 kg"
    },
    {
        id: 6,
        name: "MacBook Air 13\" M3",
        brand: "Apple",
        price: 1299,
        image: "Assets/Images/MacBook Air 13.png",
        processor: "Apple M3",
        ram: "16GB",
        storage: "512GB",
        display: "13.6-inch Liquid Retina",
        graphics: "Apple M3 GPU",
        battery: "18 hours",
        weight: "1.24 kg"
    },
    {
        id: 7,
        name: "Dell Inspiron 15",
        brand: "Dell",
        price: 799,
        image: "Assets/Images/Dell Inspiron 15.png",
        processor: "Intel Core i5-1335U",
        ram: "8GB",
        storage: "256GB",
        display: "15.6-inch FHD",
        graphics: "Intel UHD",
        battery: "8 hours",
        weight: "1.81 kg"
    },
    {
        id: 8,
        name: "HP Envy 17",
        brand: "HP",
        price: 1399,
        image: "Assets/Images/HP Envy 17.png",
        processor: "Intel Core i7-1355U",
        ram: "16GB",
        storage: "512GB",
        display: "17.3-inch FHD+",
        graphics: "NVIDIA GeForce MX550",
        battery: "11 hours",
        weight: "2.49 kg"
    },
    {
        id: 9,
        name: "Lenovo Legion 5 Pro",
        brand: "Lenovo",
        price: 1599,
        image: "Assets/Images/Lenovo Legion 5 Pro.png",
        processor: "AMD Ryzen 7 7745HX",
        ram: "16GB",
        storage: "512GB",
        display: "16-inch WQXGA 165Hz",
        graphics: "NVIDIA RTX 4060",
        battery: "7 hours",
        weight: "2.5 kg"
    },
    {
        id: 10,
        name: "ASUS ZenBook 14",
        brand: "ASUS",
        price: 999,
        image: "Assets/Images/ASUS ZenBook 14.png",
        processor: "Intel Core i5-1335U",
        ram: "16GB",
        storage: "512GB",
        display: "14-inch FHD",
        graphics: "Intel Iris Xe",
        battery: "14 hours",
        weight: "1.39 kg"
    },
    {
        id: 11,
        name: "MacBook Pro 14\" M3 Pro",
        brand: "Apple",
        price: 2499,
        image: "Assets/Images/MacBook Pro 14.png",
        processor: "Apple M3 Pro",
        ram: "18GB",
        storage: "512GB",
        display: "14.2-inch Liquid Retina XDR",
        graphics: "Apple M3 Pro GPU",
        battery: "18 hours",
        weight: "1.61 kg"
    },
    {
        id: 12,
        name: "Dell Alienware m16",
        brand: "Dell",
        price: 2299,
        image: "Assets/Images/Dell Alienware m16.png",
        processor: "Intel Core i9-13900HX",
        ram: "32GB",
        storage: "1TB",
        display: "16-inch QHD+ 240Hz",
        graphics: "NVIDIA RTX 4070",
        battery: "6 hours",
        weight: "3.11 kg"
    }
];

// ============================================
// STATE MANAGEMENT - إصلاح تحميل البيانات من localStorage
// ============================================
let cart = {};
let favorites = [];
let compareList = [];
let filteredLaptops = [...laptops];

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    loadSavedData();
    initializeApp();
    setupEventListeners();
    setupScrollAnimations();
    setupSmoothScroll();
    setupFormHandlers();
});

// تحميل البيانات المحفوظة بشكل آمن
function loadSavedData() {
    try {
        const savedCart = localStorage.getItem('cart');
        const savedFavorites = localStorage.getItem('favorites');
        const savedCompareList = localStorage.getItem('compareList');
        
        // تحميل السلة مع التحقق من صحة البيانات
        if (savedCart) {
            const parsedCart = JSON.parse(savedCart);
            // التأكد من أن السلة كائن وليس قيمة خاطئة
            if (parsedCart && typeof parsedCart === 'object' && !Array.isArray(parsedCart)) {
                cart = parsedCart;
            } else {
                cart = {};
                localStorage.setItem('cart', JSON.stringify({}));
            }
        }
        
        // تحميل المفضلة
        if (savedFavorites) {
            const parsedFavorites = JSON.parse(savedFavorites);
            if (Array.isArray(parsedFavorites)) {
                favorites = parsedFavorites;
            }
        }
        
        // تحميل قائمة المقارنة
        if (savedCompareList) {
            const parsedCompareList = JSON.parse(savedCompareList);
            if (Array.isArray(parsedCompareList)) {
                compareList = parsedCompareList;
            }
        }
    } catch (error) {
        console.error('Error loading saved data:', error);
        // إعادة تعيين البيانات في حالة وجود خطأ
        cart = {};
        favorites = [];
        compareList = [];
        localStorage.clear();
    }
}

function initializeApp() {
    renderProducts(laptops);
    updateBadges();
    loadTheme();
}

// ============================================
// THEME TOGGLE
// ============================================
function toggleTheme() {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    
    const icon = document.querySelector('#themeToggle i');
    icon.className = isLight ? 'fas fa-sun' : 'fas fa-moon';
}

function loadTheme() {
    const theme = localStorage.getItem('theme');
    if (theme === 'light') {
        document.body.classList.add('light-theme');
        document.querySelector('#themeToggle i').className = 'fas fa-sun';
    }
}

// ============================================
// EVENT LISTENERS
// ============================================
function setupEventListeners() {
    // Theme Toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    
    // Search
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    
    // Filters
    document.getElementById('filterToggle').addEventListener('click', toggleFilters);
    document.getElementById('brandFilter').addEventListener('change', applyFilters);
    document.getElementById('processorFilter').addEventListener('change', applyFilters);
    document.getElementById('ramFilter').addEventListener('change', applyFilters);
    document.getElementById('storageFilter').addEventListener('change', applyFilters);
    document.getElementById('priceFilter').addEventListener('change', applyFilters);
    document.getElementById('resetFilters').addEventListener('click', resetFilters);
    
    // Modals
    document.getElementById('compareBtn').addEventListener('click', () => openModal('compareModal'));
    document.getElementById('favoritesBtn').addEventListener('click', () => openModal('favoritesModal'));
    document.getElementById('cartBtn').addEventListener('click', () => openModal('cartModal'));
    
    document.getElementById('closeModal').addEventListener('click', () => closeModal('productModal'));
    document.getElementById('closeCompare').addEventListener('click', () => closeModal('compareModal'));
    document.getElementById('closeFavorites').addEventListener('click', () => closeModal('favoritesModal'));
    document.getElementById('closeCart').addEventListener('click', () => closeModal('cartModal'));
    
    // Close modals on outside click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });
}

// ============================================
// SEARCH FUNCTIONALITY
// ============================================
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    filteredLaptops = laptops.filter(laptop => 
        laptop.name.toLowerCase().includes(searchTerm) ||
        laptop.brand.toLowerCase().includes(searchTerm) ||
        laptop.processor.toLowerCase().includes(searchTerm)
    );
    renderProducts(filteredLaptops);
}

// ============================================
// FILTER FUNCTIONALITY
// ============================================
function toggleFilters() {
    const filters = document.getElementById('filters');
    filters.classList.toggle('active');
}

function applyFilters() {
    const brand = document.getElementById('brandFilter').value;
    const processor = document.getElementById('processorFilter').value;
    const ram = document.getElementById('ramFilter').value;
    const storage = document.getElementById('storageFilter').value;
    const price = document.getElementById('priceFilter').value;
    
    filteredLaptops = laptops.filter(laptop => {
        let matches = true;
        
        if (brand && laptop.brand !== brand) matches = false;
        if (processor && !laptop.processor.includes(processor)) matches = false;
        if (ram && laptop.ram !== ram) matches = false;
        if (storage && laptop.storage !== storage) matches = false;
        
        if (price) {
            if (price.includes('+')) {
                const minPrice = parseInt(price);
                if (laptop.price < minPrice) matches = false;
            } else {
                const [min, max] = price.split('-').map(Number);
                if (laptop.price < min || laptop.price > max) matches = false;
            }
        }
        
        return matches;
    });
    
    renderProducts(filteredLaptops);
}

function resetFilters() {
    document.getElementById('brandFilter').value = '';
    document.getElementById('processorFilter').value = '';
    document.getElementById('ramFilter').value = '';
    document.getElementById('storageFilter').value = '';
    document.getElementById('priceFilter').value = '';
    document.getElementById('searchInput').value = '';
    
    filteredLaptops = [...laptops];
    renderProducts(laptops);
}

// ============================================
// RENDER PRODUCTS
// ============================================
function renderProducts(products) {
    const grid = document.getElementById('productsGrid');
    
    if (products.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-laptop-slash"></i>
                <h3>No laptops found</h3>
                <p>Try adjusting your filters or search term</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = products.map(laptop => `
        <div class="product-card" data-id="${laptop.id}">
            <img src="${laptop.image}" alt="${laptop.name}" class="product-image" onerror="this.src='https://via.placeholder.com/250x250?text=Laptop'">
            
            <div class="product-actions">
                <button class="action-btn compare-btn ${compareList.includes(laptop.id) ? 'active' : ''}" 
                        onclick="toggleCompare(${laptop.id})" 
                        title="Compare">
                    <i class="fas fa-balance-scale"></i>
                </button>
                <button class="action-btn favorite-btn ${favorites.includes(laptop.id) ? 'active' : ''}" 
                        onclick="toggleFavorite(${laptop.id})" 
                        title="Add to Favorites">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            
            <div class="product-info">
                <div class="product-brand">${laptop.brand}</div>
                <h3 class="product-name">${laptop.name}</h3>
                
                <div class="product-specs">
                    <span class="spec-tag"><i class="fas fa-microchip"></i> ${laptop.processor.split(' ').slice(0, 3).join(' ')}</span>
                    <span class="spec-tag"><i class="fas fa-memory"></i> ${laptop.ram}</span>
                    <span class="spec-tag"><i class="fas fa-hdd"></i> ${laptop.storage}</span>
                </div>
                
                <div class="product-price">$${laptop.price.toLocaleString()}</div>
                
                <div class="product-card-actions">
                    <button class="btn-primary" onclick="addToCart(${laptop.id})">
                        <i class="fas fa-shopping-cart"></i>
                        Add to Cart
                    </button>
                    <button class="btn-secondary" onclick="viewDetails(${laptop.id})">
                        <i class="fas fa-info-circle"></i>
                        Details
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    setTimeout(() => setupScrollAnimations(), 100);
}

// ============================================
// PRODUCT DETAILS MODAL
// ============================================
function viewDetails(id) {
    const laptop = laptops.find(l => l.id === id);
    if (!laptop) return;
    
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="product-detail">
            <div>
                <img src="${laptop.image}" alt="${laptop.name}" class="product-detail-image" onerror="this.src='https://via.placeholder.com/400x400?text=Laptop'">
            </div>
            <div class="product-detail-info">
                <div class="product-detail-brand">${laptop.brand}</div>
                <h2>${laptop.name}</h2>
                <div class="product-detail-price">$${laptop.price.toLocaleString()}</div>
                
                <div class="specs-list">
                    <h3><i class="fas fa-clipboard-list"></i> Specifications</h3>
                    <div class="spec-item">
                        <span class="spec-label"><i class="fas fa-microchip"></i> Processor</span>
                        <span class="spec-value">${laptop.processor}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label"><i class="fas fa-memory"></i> RAM</span>
                        <span class="spec-value">${laptop.ram}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label"><i class="fas fa-hdd"></i> Storage</span>
                        <span class="spec-value">${laptop.storage} SSD</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label"><i class="fas fa-desktop"></i> Display</span>
                        <span class="spec-value">${laptop.display}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label"><i class="fas fa-photo-video"></i> Graphics</span>
                        <span class="spec-value">${laptop.graphics}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label"><i class="fas fa-battery-full"></i> Battery Life</span>
                        <span class="spec-value">${laptop.battery}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label"><i class="fas fa-weight"></i> Weight</span>
                        <span class="spec-value">${laptop.weight}</span>
                    </div>
                </div>
                
                <div class="detail-actions">
                    <button class="btn-primary" onclick="addToCart(${laptop.id}); closeModal('productModal');">
                        <i class="fas fa-shopping-cart"></i>
                        Add to Cart
                    </button>
                    <button class="btn-secondary ${favorites.includes(laptop.id) ? 'active' : ''}" 
                            onclick="toggleFavorite(${laptop.id}); viewDetails(${laptop.id});">
                        <i class="fas fa-heart"></i>
                        ${favorites.includes(laptop.id) ? 'Remove from' : 'Add to'} Favorites
                    </button>
                </div>
            </div>
        </div>
    `;
    
    openModal('productModal');
}

// ============================================
// CART FUNCTIONALITY - إصلاح كامل
// ============================================
function addToCart(id) {
    const laptop = laptops.find(l => l.id === id);
    if (!laptop) {
        showToast('Error', 'Product not found', 'error');
        return;
    }
    
    if (cart[id]) {
        cart[id]++;
    } else {
        cart[id] = 1;
    }
    
    saveCart();
    updateBadges();
    showToast('Added to Cart!', `${laptop.name} has been added to your cart.`, 'success');
}

function removeFromCart(id) {
    delete cart[id];
    saveCart();
    updateBadges();
    renderCart();
    showToast('Removed!', 'Item removed from cart.', 'info');
}

function updateQuantity(id, quantity) {
    const qty = parseInt(quantity);
    
    if (isNaN(qty) || qty <= 0) {
        removeFromCart(id);
        return;
    }
    
    cart[id] = qty;
    saveCart();
    updateBadges();
    renderCart();
}

function saveCart() {
    try {
        localStorage.setItem('cart', JSON.stringify(cart));
    } catch (error) {
        console.error('Error saving cart:', error);
        showToast('Error', 'Failed to save cart', 'error');
    }
}

function getCartCount() {
    return Object.values(cart).reduce((sum, qty) => sum + parseInt(qty), 0);
}

function getCartTotal() {
    return Object.keys(cart).reduce((sum, id) => {
        const laptop = laptops.find(l => l.id === parseInt(id));
        return sum + (laptop ? laptop.price * parseInt(cart[id]) : 0);
    }, 0);
}

function clearCart() {
    cart = {};
    saveCart();
    updateBadges();
    renderCart();
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutBtn = document.querySelector('.checkout-btn');
    
    const cartIds = Object.keys(cart);
    
    // التحقق من أن السلة فارغة
    if (cartIds.length === 0 || getCartCount() === 0) {
        cartItems.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add some laptops to get started</p>
            </div>
        `;
        cartTotal.textContent = '0';
        if (checkoutBtn) {
            checkoutBtn.disabled = true;
            checkoutBtn.style.opacity = '0.5';
            checkoutBtn.style.cursor = 'not-allowed';
        }
        return;
    }
    
    const cartLaptops = cartIds.map(id => {
        const laptop = laptops.find(l => l.id === parseInt(id));
        return laptop ? {
            laptop: laptop,
            quantity: parseInt(cart[id])
        } : null;
    }).filter(item => item !== null);
    
    const total = getCartTotal();
    
    cartItems.innerHTML = cartLaptops.map(({laptop, quantity}) => `
        <div class="cart-item">
            <img src="${laptop.image}" alt="${laptop.name}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/100x100?text=Laptop'">
            <div class="cart-item-info">
                <div class="cart-item-name">${laptop.name}</div>
                <div class="cart-item-price">$${laptop.price.toLocaleString()} × ${quantity}</div>
                <div class="quantity-controls">
                    <button onclick="updateQuantity(${laptop.id}, ${quantity - 1})" class="qty-btn">
                        <i class="fas fa-minus"></i>
                    </button>
                    <input type="number" value="${quantity}" min="1" max="99"
                           onchange="updateQuantity(${laptop.id}, this.value)" 
                           class="qty-input">
                    <button onclick="updateQuantity(${laptop.id}, ${quantity + 1})" class="qty-btn">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
            <div class="cart-item-total">
                $${(laptop.price * quantity).toLocaleString()}
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${laptop.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
    
    cartTotal.textContent = total.toLocaleString();
    
    if (checkoutBtn) {
        checkoutBtn.disabled = false;
        checkoutBtn.style.opacity = '1';
        checkoutBtn.style.cursor = 'pointer';
    }
}

// ============================================
// FAVORITES FUNCTIONALITY - محدّث وبدون أخطاء
// ============================================
function toggleFavorite(id) {
    const laptop = laptops.find(l => l.id === id);
    if (!laptop) return;
    
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
        showToast('Removed!', `${laptop.name} removed from favorites.`, 'info');
    } else {
        favorites.push(id);
        showToast('Added to Favorites!', `${laptop.name} saved to your favorites.`, 'success');
    }
    
    saveFavorites();
    updateBadges();
    renderProducts(filteredLaptops);
    
    // تحديث modal المفضلة إذا كان مفتوحاً
    const favoritesModal = document.getElementById('favoritesModal');
    if (favoritesModal && favoritesModal.classList.contains('active')) {
        renderFavorites();
    }
}

function saveFavorites() {
    try {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    } catch (error) {
        console.error('Error saving favorites:', error);
        showToast('Error', 'Failed to save favorites', 'error');
    }
}

function renderFavorites() {
    const favoritesGrid = document.getElementById('favoritesGrid');
    
    if (!favoritesGrid) {
        console.error('Favorites grid not found');
        return;
    }
    
    // تحديث من localStorage للتأكد من أحدث البيانات
    try {
        const savedFavorites = localStorage.getItem('favorites');
        if (savedFavorites) {
            favorites = JSON.parse(savedFavorites);
        }
    } catch (error) {
        console.error('Error loading favorites:', error);
    }
    
    if (favorites.length === 0) {
        favoritesGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-heart-broken"></i>
                <h3>No favorites yet</h3>
                <p>Add laptops to your favorites to see them here</p>
            </div>
        `;
        return;
    }
    
    const favoriteLaptops = laptops.filter(l => favorites.includes(l.id));
    
    if (favoriteLaptops.length === 0) {
        favoritesGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-heart-broken"></i>
                <h3>No favorites found</h3>
                <p>Your favorite items are no longer available</p>
            </div>
        `;
        return;
    }
    
    favoritesGrid.innerHTML = favoriteLaptops.map(laptop => `
        <div class="product-card animate" data-id="${laptop.id}">
            <img src="${laptop.image}" alt="${laptop.name}" class="product-image" onerror="this.src='https://via.placeholder.com/250x250?text=Laptop'">
            
            <div class="product-actions">
                <button class="action-btn compare-btn ${compareList.includes(laptop.id) ? 'active' : ''}" 
                        onclick="toggleCompare(${laptop.id})" 
                        title="Compare">
                    <i class="fas fa-balance-scale"></i>
                </button>
                <button class="action-btn favorite-btn active" 
                        onclick="toggleFavorite(${laptop.id})" 
                        title="Remove from Favorites">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            
            <div class="product-info">
                <div class="product-brand">${laptop.brand}</div>
                <h3 class="product-name">${laptop.name}</h3>
                
                <div class="product-specs">
                    <span class="spec-tag"><i class="fas fa-microchip"></i> ${laptop.processor.split(' ').slice(0, 3).join(' ')}</span>
                    <span class="spec-tag"><i class="fas fa-memory"></i> ${laptop.ram}</span>
                    <span class="spec-tag"><i class="fas fa-hdd"></i> ${laptop.storage}</span>
                </div>
                
                <div class="product-price">$${laptop.price.toLocaleString()}</div>
                
                <div class="product-card-actions">
                    <button class="btn-primary" onclick="addToCart(${laptop.id})">
                        <i class="fas fa-shopping-cart"></i>
                        Add to Cart
                    </button>
                    <button class="btn-secondary" onclick="viewDetails(${laptop.id})">
                        <i class="fas fa-info-circle"></i>
                        Details
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // تفعيل الأنيميشن
    setTimeout(() => {
        favoritesGrid.querySelectorAll('.product-card').forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }, 50);
}

// ============================================
// COMPARE FUNCTIONALITY
// ============================================
function toggleCompare(id) {
    if (compareList.includes(id)) {
        compareList = compareList.filter(item => item !== id);
        showToast('Removed!', 'Removed from comparison list.', 'info');
    } else {
        if (compareList.length >= 4) {
            showToast('Limit Reached!', 'You can compare up to 4 laptops at a time.', 'warning');
            return;
        }
        compareList.push(id);
        showToast('Added to Compare!', 'Added to comparison list.', 'success');
    }
    saveCompareList();
    updateBadges();
    renderProducts(filteredLaptops);
}

function saveCompareList() {
    try {
        localStorage.setItem('compareList', JSON.stringify(compareList));
    } catch (error) {
        console.error('Error saving compare list:', error);
    }
}

function renderCompare() {
    const compareGrid = document.getElementById('compareGrid');
    
    if (compareList.length === 0) {
        compareGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-balance-scale"></i>
                <h3>No laptops to compare</h3>
                <p>Add laptops to comparison to see them here</p>
            </div>
        `;
        return;
    }
    
    const compareLaptops = laptops.filter(l => compareList.includes(l.id));
    
    compareGrid.innerHTML = compareLaptops.map(laptop => `
        <div class="compare-item">
            <button class="compare-remove" onclick="toggleCompare(${laptop.id}); renderCompare();">
                <i class="fas fa-times"></i>
            </button>
            <img src="${laptop.image}" alt="${laptop.name}" class="compare-image" onerror="this.src='https://via.placeholder.com/200x200?text=Laptop'">
            <h3>${laptop.name}</h3>
            <div class="specs-list">
                <div class="spec-item">
                    <span class="spec-label">Price</span>
                    <span class="spec-value">$${laptop.price.toLocaleString()}</span>
                </div>
                <div class="spec-item">
                    <span class="spec-label">Processor</span>
                    <span class="spec-value">${laptop.processor}</span>
                </div>
                <div class="spec-item">
                    <span class="spec-label">RAM</span>
                    <span class="spec-value">${laptop.ram}</span>
                </div>
                <div class="spec-item">
                    <span class="spec-label">Storage</span>
                    <span class="spec-value">${laptop.storage}</span>
                </div>
                <div class="spec-item">
                    <span class="spec-label">Display</span>
                    <span class="spec-value">${laptop.display}</span>
                </div>
                <div class="spec-item">
                    <span class="spec-label">Graphics</span>
                    <span class="spec-value">${laptop.graphics}</span>
                </div>
                <div class="spec-item">
                    <span class="spec-label">Battery</span>
                    <span class="spec-value">${laptop.battery}</span>
                </div>
                <div class="spec-item">
                    <span class="spec-label">Weight</span>
                    <span class="spec-value">${laptop.weight}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// ============================================
// MODAL FUNCTIONS - محدّثة
// ============================================
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) {
        console.error(`Modal ${modalId} not found`);
        return;
    }
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // تحديث المحتوى حسب نوع Modal
    if (modalId === 'cartModal') {
        renderCart();
    } else if (modalId === 'favoritesModal') {
        renderFavorites();
    } else if (modalId === 'compareModal') {
        renderCompare();
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// ============================================
// UPDATE BADGES
// ============================================
function updateBadges() {
    const cartCount = getCartCount();
    document.getElementById('cartBadge').textContent = cartCount;
    document.getElementById('favoritesBadge').textContent = favorites.length;
    document.getElementById('compareBadge').textContent = compareList.length;
}

// ============================================
// TOAST NOTIFICATION SYSTEM
// ============================================
function showToast(title, message, type = 'info') {
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) return;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-times-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas ${icons[type]}"></i>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
    `;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// ============================================
// CHECKOUT PROCESS - إصلاح كامل ومحترف
// ============================================
function processCheckout() {
    const cartIds = Object.keys(cart);
    
    // التحقق من أن السلة غير فارغة
    if (cartIds.length === 0 || getCartCount() === 0) {
        showToast('Cart Empty!', 'Please add items to your cart before checkout.', 'warning');
        return;
    }
    
    // إغلاق modal السلة
    closeModal('cartModal');
    
    // فتح modal الدفع بعد تأخير بسيط
    setTimeout(() => openCheckoutModal(), 300);
}

function openCheckoutModal() {
    // حذف أي modal دفع موجود
    const existingModal = document.getElementById('checkoutModal');
    if (existingModal) existingModal.remove();
    
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.id = 'checkoutModal';
    
    const total = getCartTotal();
    const itemCount = getCartCount();
    
    // الحصول على عناصر السلة للملخص
    const cartItems = Object.keys(cart).map(id => {
        const laptop = laptops.find(l => l.id === parseInt(id));
        return laptop ? {
            name: laptop.name,
            quantity: parseInt(cart[id]),
            price: laptop.price
        } : null;
    }).filter(item => item !== null);
    
    modal.innerHTML = `
        <div class="modal-content checkout-modal">
            <button class="modal-close" onclick="closeCheckoutModal()">
                <i class="fas fa-times"></i>
            </button>
            <h2><i class="fas fa-shopping-bag"></i> Complete Your Order</h2>
            
            <div class="checkout-summary">
                <h3>Order Summary</h3>
                ${cartItems.map(item => `
                    <div class="summary-item">
                        <span>${item.name} × ${item.quantity}</span>
                        <span>$${(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                `).join('')}
                <div class="summary-item">
                    <span>Subtotal (${itemCount} items)</span>
                    <span>$${total.toLocaleString()}</span>
                </div>
                <div class="summary-item">
                    <span>Shipping</span>
                    <span class="free-badge">FREE</span>
                </div>
                <div class="summary-item total">
                    <span><strong>Total</strong></span>
                    <span><strong>$${total.toLocaleString()}</strong></span>
                </div>
            </div>
            
            <form class="checkout-form" id="checkoutFormMain" onsubmit="handleCheckoutSubmit(event)">
                <h3><i class="fas fa-user"></i> Personal Information</h3>
                <div class="form-row">
                    <input type="text" id="firstName" placeholder="First Name" required>
                    <input type="text" id="lastName" placeholder="Last Name" required>
                </div>
                <input type="email" id="email" placeholder="Email Address" required>
                <input type="tel" id="phone" placeholder="Phone Number" pattern="[0-9+\\-\\s()]+" required>
                
                <h3><i class="fas fa-map-marker-alt"></i> Shipping Address</h3>
                <input type="text" id="address" placeholder="Street Address" required>
                <div class="form-row">
                    <input type="text" id="city" placeholder="City" required>
                    <input type="text" id="state" placeholder="State/Province" required>
                </div>
                <div class="form-row">
                    <input type="text" id="zipCode" placeholder="ZIP/Postal Code" required>
                    <input type="text" id="country" placeholder="Country" required>
                </div>
                
                <h3><i class="fas fa-credit-card"></i> Payment Method</h3>
                <div class="payment-methods">
                    <label class="payment-option">
                        <input type="radio" name="payment" value="card" checked onchange="toggleCardDetails()">
                        <span>
                            <i class="fas fa-credit-card"></i>
                            Credit/Debit Card
                        </span>
                    </label>
                    <label class="payment-option">
                        <input type="radio" name="payment" value="paypal" onchange="toggleCardDetails()">
                        <span>
                            <i class="fab fa-paypal"></i>
                            PayPal
                        </span>
                    </label>
                </div>
                
                <div class="card-details" id="cardDetails">
                    <input type="text" id="cardNumber" placeholder="Card Number (16 digits)" pattern="[0-9]{16}" maxlength="16" required>
                    <div class="form-row">
                        <input type="text" id="cardExpiry" placeholder="MM/YY" pattern="(0[1-9]|1[0-2])/[0-9]{2}" maxlength="5" required>
                        <input type="text" id="cardCVV" placeholder="CVV (3-4 digits)" pattern="[0-9]{3,4}" maxlength="4" required>
                    </div>
                    <input type="text" id="cardName" placeholder="Cardholder Name" required>
                </div>
                
                <button type="submit" class="btn-checkout">
                    <i class="fas fa-lock"></i>
                    Place Order - $${total.toLocaleString()}
                </button>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // إضافة مستمع للضغط خارج النافذة لإغلاقها
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeCheckoutModal();
        }
    });
}

function toggleCardDetails() {
    const cardDetails = document.getElementById('cardDetails');
    const cardInputs = cardDetails.querySelectorAll('input');
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    
    if (paymentMethod === 'card') {
        cardDetails.style.display = 'flex';
        cardInputs.forEach(input => input.required = true);
    } else {
        cardDetails.style.display = 'none';
        cardInputs.forEach(input => input.required = false);
    }
}

function handleCheckoutSubmit(event) {
    event.preventDefault();
    
    // الحصول على بيانات النموذج
    const formData = {
        firstName: document.getElementById('firstName').value.trim(),
        lastName: document.getElementById('lastName').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        address: document.getElementById('address').value.trim(),
        city: document.getElementById('city').value.trim(),
        state: document.getElementById('state').value.trim(),
        zipCode: document.getElementById('zipCode').value.trim(),
        country: document.getElementById('country').value.trim(),
        paymentMethod: document.querySelector('input[name="payment"]:checked').value
    };
    
    // التحقق من بيانات الدفع إذا كانت البطاقة محددة
    if (formData.paymentMethod === 'card') {
        const cardNumber = document.getElementById('cardNumber').value.trim();
        const cardExpiry = document.getElementById('cardExpiry').value.trim();
        const cardCVV = document.getElementById('cardCVV').value.trim();
        const cardName = document.getElementById('cardName').value.trim();
        
        if (!cardNumber || !cardExpiry || !cardCVV || !cardName) {
            showToast('Invalid Payment', 'Please complete all card details.', 'error');
            return;
        }
        
        // التحقق من صحة رقم البطاقة
        if (cardNumber.length !== 16 || !/^\d+$/.test(cardNumber)) {
            showToast('Invalid Card', 'Card number must be 16 digits.', 'error');
            return;
        }
        
        // التحقق من صحة تاريخ الانتهاء
        if (!/^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(cardExpiry)) {
            showToast('Invalid Expiry', 'Expiry date must be in MM/YY format.', 'error');
            return;
        }
        
        // التحقق من صحة CVV
        if (cardCVV.length < 3 || cardCVV.length > 4 || !/^\d+$/.test(cardCVV)) {
            showToast('Invalid CVV', 'CVV must be 3 or 4 digits.', 'error');
            return;
        }
    }
    
    // عرض معالجة
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalContent = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing Payment...';
    
    // محاكاة معالجة الدفع
    setTimeout(() => {
        completeOrder(formData);
    }, 2000);
}

function completeOrder(orderData) {
    // إنشاء رقم الطلب
    const orderNumber = 'LH' + Date.now().toString().slice(-8);
    
    // حفظ تفاصيل الطلب
    const orderDetails = {
        orderNumber: orderNumber,
        items: Object.keys(cart).map(id => {
            const laptop = laptops.find(l => l.id === parseInt(id));
            return laptop ? {
                id: laptop.id,
                name: laptop.name,
                quantity: parseInt(cart[id]),
                price: laptop.price
            } : null;
        }).filter(item => item !== null),
        total: getCartTotal(),
        customerInfo: orderData,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };
    
    // حفظ في localStorage
    try {
        const orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders.push(orderDetails);
        localStorage.setItem('orders', JSON.stringify(orders));
    } catch (error) {
        console.error('Error saving order:', error);
    }
    
    // تفريغ السلة
    clearCart();
    
    // إغلاق modal الدفع
    closeCheckoutModal();
    
    // عرض modal النجاح
    setTimeout(() => showOrderSuccess(orderDetails), 300);
}

function closeCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = '';
        }, 300);
    }
}

function showOrderSuccess(orderDetails) {
    // حذف أي modal نجاح موجود
    const existingModal = document.getElementById('successModal');
    if (existingModal) existingModal.remove();
    
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.id = 'successModal';
    
    modal.innerHTML = `
        <div class="modal-content success-modal">
            <div class="success-content">
                <div class="success-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <h2>Order Placed Successfully!</h2>
                <p>Thank you for your purchase! Your order has been confirmed and will be processed shortly.</p>
                
                <div class="order-details">
                    <div class="detail-item">
                        <i class="fas fa-hashtag"></i>
                        <div>
                            <strong>Order Number</strong><br>
                            <span>${orderDetails.orderNumber}</span>
                        </div>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-calendar"></i>
                        <div>
                            <strong>Order Date</strong><br>
                            <span>${orderDetails.date} at ${orderDetails.time}</span>
                        </div>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-dollar-sign"></i>
                        <div>
                            <strong>Total Amount</strong><br>
                            <span>$${orderDetails.total.toLocaleString()}</span>
                        </div>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-envelope"></i>
                        <div>
                            <strong>Confirmation Email</strong><br>
                            <span>Sent to ${orderDetails.customerInfo.email}</span>
                        </div>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-truck"></i>
                        <div>
                            <strong>Estimated Delivery</strong><br>
                            <span>3-5 Business Days</span>
                        </div>
                    </div>
                </div>
                
                <div class="detail-actions">
                    <button class="btn-primary" onclick="closeSuccessModal()">
                        <i class="fas fa-shopping-bag"></i>
                        Continue Shopping
                    </button>
                    <button class="btn-secondary" onclick="printOrder('${orderDetails.orderNumber}')">
                        <i class="fas fa-print"></i>
                        Print Receipt
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // إضافة مستمع للضغط خارج النافذة لإغلاقها
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeSuccessModal();
        }
    });
}

function closeSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = '';
        }, 300);
    }
}

function printOrder(orderNumber) {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const order = orders.find(o => o.orderNumber === orderNumber);
    
    if (!order) {
        showToast('Error', 'Order not found', 'error');
        return;
    }
    
    const printWindow = window.open('', '', 'width=800,height=600');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Order Receipt - ${orderNumber}</title>
            <style>
                body { 
                    font-family: Arial, sans-serif; 
                    padding: 40px;
                    max-width: 800px;
                    margin: 0 auto;
                }
                h1 { 
                    color: #5b7ec9; 
                    border-bottom: 3px solid #5b7ec9;
                    padding-bottom: 10px;
                }
                .detail { 
                    margin: 10px 0;
                    padding: 5px 0;
                }
                .detail strong {
                    display: inline-block;
                    width: 150px;
                }
                .items { 
                    margin-top: 30px; 
                    border-top: 2px solid #ccc; 
                    padding-top: 20px; 
                }
                .item {
                    padding: 10px;
                    border-bottom: 1px solid #eee;
                }
                .total { 
                    font-size: 24px; 
                    font-weight: bold; 
                    margin-top: 20px;
                    text-align: right;
                    padding-top: 20px;
                    border-top: 2px solid #333;
                }
                @media print {
                    body { padding: 20px; }
                }
            </style>
        </head>
        <body>
            <h1>LaptopHub - Order Receipt</h1>
            <div class="detail"><strong>Order Number:</strong> ${order.orderNumber}</div>
            <div class="detail"><strong>Date:</strong> ${order.date}</div>
            <div class="detail"><strong>Time:</strong> ${order.time}</div>
            <div class="detail"><strong>Customer:</strong> ${order.customerInfo.firstName} ${order.customerInfo.lastName}</div>
            <div class="detail"><strong>Email:</strong> ${order.customerInfo.email}</div>
            <div class="detail"><strong>Phone:</strong> ${order.customerInfo.phone}</div>
            <div class="detail"><strong>Shipping Address:</strong> ${order.customerInfo.address}, ${order.customerInfo.city}, ${order.customerInfo.state} ${order.customerInfo.zipCode}, ${order.customerInfo.country}</div>
            
            <div class="items">
                <h2>Items Ordered:</h2>
                ${order.items.map(item => `
                    <div class="item">
                        <strong>${item.name}</strong><br>
                        Quantity: ${item.quantity} × $${item.price.toLocaleString()} = $${(item.price * item.quantity).toLocaleString()}
                    </div>
                `).join('')}
            </div>
            
            <div class="total">Total: $${order.total.toLocaleString()}</div>
            
            <p style="margin-top: 40px; text-align: center; color: #666;">
                Thank you for your purchase!<br>
                For support, contact us at LaptopHub@info.com or call +1 (555) 123-4567
            </p>
        </body>
        </html>
    `);
    printWindow.document.close();
    
    // الطباعة تلقائياً بعد تحميل المحتوى
    setTimeout(() => {
        printWindow.print();
    }, 250);
}

// ============================================
// FORM HANDLERS
// ============================================
function setupFormHandlers() {
    // Newsletter Form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input[type="email"]').value;
            showToast('Subscribed!', `Thank you! We'll send updates to ${email}`, 'success');
            newsletterForm.reset();
        });
    }
    
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Message Sent!', 'Thank you for contacting us. We will respond soon.', 'success');
            contactForm.reset();
        });
    }
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.product-card, .section-header, .feature-card, .testimonial-card').forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// SMOOTH SCROLL
// ============================================
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || !href) return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// تنظيف البيانات المحفوظة
function cleanupStorage() {
    // حذف البيانات القديمة أو الفاسدة
    try {
        const cart = JSON.parse(localStorage.getItem('cart') || '{}');
        const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        const compareList = JSON.parse(localStorage.getItem('compareList') || '[]');
        
        // التحقق من صحة البيانات
        if (typeof cart !== 'object' || Array.isArray(cart)) {
            localStorage.setItem('cart', JSON.stringify({}));
        }
        if (!Array.isArray(favorites)) {
            localStorage.setItem('favorites', JSON.stringify([]));
        }
        if (!Array.isArray(compareList)) {
            localStorage.setItem('compareList', JSON.stringify([]));
        }
    } catch (error) {
        console.error('Error cleaning storage:', error);
        localStorage.clear();
    }
}

// تشغيل التنظيف عند التحميل
cleanupStorage();

// ============================================
// CONSOLE SIGNATURE
// ============================================
console.log('%c🚀 LaptopHub', 'color: #5b7ec9; font-size: 24px; font-weight: bold;');
console.log('%c✨ Professional E-Commerce Platform', 'color: #4ade80; font-size: 14px;');
console.log('%c📦 Version 2.0 - Bug Fixed & Optimized', 'color: #fbbf24; font-size: 12px;');