// Main JavaScript for Loveful Craft Studio LLC

// Product data
const products = [
    {
        id: 1,
        name: "Classic Engraved Keychain",
        price: 24.99,
        originalPrice: 34.99,
        description: "Timeless design with custom engraving option",
        images: ["main-image-1.jpeg", "main-image-2.jpeg", "main-image-3.jpeg", "main-image-4.jpeg"],
        category: "Classic"
    },
    {
        id: 2,
        name: "Heart Shaped Keychain",
        price: 29.99,
        originalPrice: 39.99,
        description: "Romantic heart design perfect for couples",
        images: ["variant-image-1.jpeg", "variant-image-2.jpeg"],
        category: "Romantic"
    },
    {
        id: 3,
        name: "Premium Metal Keychain",
        price: 34.99,
        originalPrice: 44.99,
        description: "High-quality metal with laser engraving",
        images: ["variant-image-1.jpeg", "variant-image-2.jpeg", "variant-image-3.jpeg", "variant-image-4.jpeg"],
        category: "Premium"
    },
    {
        id: 4,
        name: "Custom Photo Keychain",
        price: 27.99,
        originalPrice: 37.99,
        description: "Personalized with your favorite photo",
        images: ["main-image-1.jpeg", "main-image-2.jpeg", "main-image-3.jpeg", "main-image-4.jpeg"],
        category: "Photo"
    },
    {
        id: 5,
        name: "Leather Keychain",
        price: 32.99,
        originalPrice: 42.99,
        description: "Genuine leather with metal engraving",
        images: ["variant-image-1.jpeg", "variant-image-2.jpeg", "variant-image-3.jpeg", "variant-image-4.jpeg"],
        category: "Leather"
    },
    {
        id: 6,
        name: "Minimalist Keychain",
        price: 22.99,
        originalPrice: 32.99,
        description: "Simple and elegant design",
        images: ["main-image-1.jpeg", "main-image-2.jpeg", "main-image-3.jpeg", "main-image-4.jpeg"],
        category: "Minimalist"
    }
];

// Shopping Cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Update cart count
function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'inline-block' : 'none';
    }
}

// Add to cart
function addToCart(productId, quantity = 1, variant = null) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => 
        item.id === productId && 
        (variant ? item.variant === variant : !item.variant)
    );

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            originalPrice: product.originalPrice,
            image: product.images[0],
            quantity: quantity,
            variant: variant
        });
    }

    saveCart();
    updateCartCount();
    showToast('Product added to cart!', 'success');
}

// Remove from cart
function removeFromCart(productId, variant = null) {
    cart = cart.filter(item => 
        !(item.id === productId && (variant ? item.variant === variant : !item.variant))
    );
    saveCart();
    updateCartCount();
    renderCart();
    showToast('Product removed from cart', 'info');
}

// Update quantity
function updateQuantity(productId, quantity, variant = null) {
    const item = cart.find(item => 
        item.id === productId && 
        (variant ? item.variant === variant : !item.variant)
    );
    
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId, variant);
        } else {
            item.quantity = quantity;
            saveCart();
            updateCartCount();
            renderCart();
        }
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Clear cart
function clearCart() {
    cart = [];
    saveCart();
    updateCartCount();
    renderCart();
    showToast('Cart cleared', 'info');
}

// Calculate total
function calculateTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Show toast notification
function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toast-container') || createToastContainer();
    
    const toast = document.createElement('div');
    toast.className = `custom-toast ${type} fade-in`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function createToastContainer() {
    const container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
    return container;
}

// Format price
function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
}

// Render products
function renderProducts(containerId, productsToRender = products) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = productsToRender.map(product => `
        <div class="col-lg-4 col-md-6 mb-4">
            <div class="product-card">
                <img src="products/${product.id}/${product.images[0]}" class="product-image" alt="${product.name}">
                <div class="card-body">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text">${product.description}</p>
                    <div class="mb-3">
                        <span class="price">${formatPrice(product.price)}</span>
                        <span class="original-price ms-2">${formatPrice(product.originalPrice)}</span>
                    </div>
                    <div class="d-flex gap-2">
                        <button class="btn btn-primary flex-fill" onclick="addToCart(${product.id})">
                            <i class="fas fa-cart-plus me-2"></i>Add to Cart
                        </button>
                        <a href="product-detail.html?id=${product.id}" class="btn btn-outline-primary">
                            <i class="fas fa-eye"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Render cart
function renderCart() {
    const cartContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="text-center py-5">
                <i class="fas fa-shopping-cart fa-3x text-muted mb-3"></i>
                <h4>Your cart is empty</h4>
                <p class="text-muted">Add some products to get started!</p>
                <a href="products.html" class="btn btn-primary">Shop Now</a>
            </div>
        `;
        if (cartTotal) cartTotal.textContent = formatPrice(0);
        return;
    }

    cartContainer.innerHTML = cart.map(item => `
        <div class="cart-item d-flex align-items-center mb-3 p-3 bg-white rounded shadow-sm">
            <img src="products/${item.id}/${item.image}" class="cart-item-image me-3" alt="${item.name}">
            <div class="flex-grow-1">
                <h6 class="mb-1">${item.name}</h6>
                ${item.variant ? `<small class="text-muted">Variant: ${item.variant}</small><br>` : ''}
                <div class="d-flex align-items-center gap-3 mt-2">
                    <div class="quantity-control">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1}, '${item.variant || ''}')">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="mx-2">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1}, '${item.variant || ''}')">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <span class="fw-bold">${formatPrice(item.price * item.quantity)}</span>
                </div>
            </div>
            <button class="btn btn-danger btn-sm" onclick="removeFromCart(${item.id}, '${item.variant || ''}')">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');

    if (cartTotal) {
        cartTotal.textContent = formatPrice(calculateTotal());
    }
}

// Product detail functions
function renderProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (!productId) return;

    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Main image
    const mainImageContainer = document.getElementById('main-product-image');
    if (mainImageContainer) {
        mainImageContainer.innerHTML = `
            <img src="products/${product.id}/${product.images[0]}" class="main-product-image" id="main-image" alt="${product.name}">
        `;
    }

    // Thumbnails
    const thumbnailsContainer = document.getElementById('product-thumbnails');
    if (thumbnailsContainer) {
        thumbnailsContainer.innerHTML = product.images.map((image, index) => `
            <img src="products/${product.id}/${image}" 
                 class="thumbnail-image me-2 ${index === 0 ? 'active' : ''}" 
                 onclick="changeMainImage('products/${product.id}/${image}', this)"
                 alt="Thumbnail ${index + 1}">
        `).join('');
    }

    // Product info
    const productInfo = document.getElementById('product-info');
    if (productInfo) {
        productInfo.innerHTML = `
            <h2 class="mb-3">${product.name}</h2>
            <div class="mb-3">
                <span class="price h3">${formatPrice(product.price)}</span>
                <span class="original-price h5 ms-2">${formatPrice(product.originalPrice)}</span>
            </div>
            <p class="text-muted mb-4">${product.description}</p>
            
            <div class="mb-4">
                <label class="form-label fw-bold">Quantity:</label>
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="changeQuantity(-1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <input type="number" id="product-quantity" class="form-control text-center mx-2" 
                           value="1" min="1" max="10" style="width: 60px;">
                    <button class="quantity-btn" onclick="changeQuantity(1)">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
            
            <div class="mb-4">
                <label class="form-label fw-bold">Engraving Text (Optional):</label>
                <textarea class="form-control" id="engraving-text" rows="3" 
                          placeholder="Enter text for engraving (max 50 characters)" maxlength="50"></textarea>
            </div>
            
            <div class="d-flex gap-3">
                <button class="btn btn-primary btn-lg flex-fill" onclick="addToCartWithDetails()">
                    <i class="fas fa-cart-plus me-2"></i>Add to Cart
                </button>
                <button class="btn btn-outline-primary btn-lg" onclick="buyNow()">
                    <i class="fas fa-bolt me-2"></i>Buy Now
                </button>
            </div>
        `;
    }
}

function changeMainImage(imageSrc, thumbnail) {
    const mainImage = document.getElementById('main-image');
    if (mainImage) {
        mainImage.src = imageSrc;
    }
    
    // Update active thumbnail
    document.querySelectorAll('.thumbnail-image').forEach(thumb => {
        thumb.classList.remove('active');
    });
    thumbnail.classList.add('active');
}

function changeQuantity(delta) {
    const quantityInput = document.getElementById('product-quantity');
    if (quantityInput) {
        const newValue = parseInt(quantityInput.value) + delta;
        if (newValue >= 1 && newValue <= 10) {
            quantityInput.value = newValue;
        }
    }
}

function addToCartWithDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const quantity = parseInt(document.getElementById('product-quantity')?.value || 1);
    const engravingText = document.getElementById('engraving-text')?.value || '';
    
    addToCart(productId, quantity, engravingText);
}

function buyNow() {
    addToCartWithDetails();
    window.location.href = 'cart.html';
}

// Newsletter form
function initNewsletterForm() {
    const form = document.getElementById('newsletter-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = form.querySelector('input[type="email"]').value;
            showToast('Thank you for subscribing!', 'success');
            form.reset();
        });
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    initNewsletterForm();
    
    // Page-specific initializations
    if (document.getElementById('featured-products')) {
        // Show first 3 products as featured
        renderProducts('featured-products', products.slice(0, 3));
    }
    
    if (document.getElementById('cart-items')) {
        renderCart();
    }
    
    if (document.getElementById('main-product-image')) {
        renderProductDetail();
    }
    
    if (document.getElementById('all-products')) {
        renderProducts('all-products');
    }
});

// Export functions for global access
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.changeMainImage = changeMainImage;
window.changeQuantity = changeQuantity;
window.addToCartWithDetails = addToCartWithDetails;
window.buyNow = buyNow;
