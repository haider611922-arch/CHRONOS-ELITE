/* ===================================
   CHRONOS ELITE - JAVASCRIPT
   Interactive Features & Animations
   =================================== */

// ========== DOM ELEMENTS ==========
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// ========== MOBILE NAVIGATION TOGGLE ==========
/**
 * Toggles the mobile navigation menu
 * Adds/removes active classes for hamburger icon animation
 * and mobile menu visibility
 */
if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a nav link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ========== SMOOTH SCROLLING ==========
/**
 * Enables smooth scrolling for all anchor links
 * that start with #
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== NAVBAR SCROLL EFFECT ==========
/**
 * Adds shadow to navbar when scrolling down
 * for better visibility over content
 */
const navbar = document.querySelector('.navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
}

// ========== ADD TO CART FUNCTIONALITY ==========
/**
 * Simulates adding a product to cart
 * Shows an alert with product details
 * @param {string} productName - Name of the watch
 * @param {number} price - Price of the watch
 */
function addToCart(productName, price) {
    // Format price with comma separator
    const formattedPrice = price.toLocaleString('en-US');
    
    // Show success alert
    alert(`✓ Successfully Added to Cart!\n\nProduct: ${productName}\nPrice: $${formattedPrice}\n\nThank you for choosing Chronos Elite!`);
    
    // Optional: Add animation to button
    const button = event.target;
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 200);
    
    // Log to console for development
    console.log(`Added to cart: ${productName} - $${formattedPrice}`);
}

// ========== CONTACT FORM SUBMISSION ==========
/**
 * Handles contact form submission
 * Validates form fields and shows success message
 */
function handleContactSubmit() {
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();
    
    // Validation
    if (!name) {
        alert('Please enter your name.');
        document.getElementById('name').focus();
        return;
    }
    
    if (!email) {
        alert('Please enter your email address.');
        document.getElementById('email').focus();
        return;
    }
    
    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        document.getElementById('email').focus();
        return;
    }
    
    if (!subject) {
        alert('Please select a subject.');
        document.getElementById('subject').focus();
        return;
    }
    
    if (!message) {
        alert('Please enter your message.');
        document.getElementById('message').focus();
        return;
    }
    
    // Success message
    alert(`✓ Message Sent Successfully!\n\nThank you, ${name}!\n\nWe've received your message and will respond to ${email} within 24-48 hours.\n\nChronos Elite Team`);
    
    // Reset form
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('phone').value = '';
    document.getElementById('subject').value = '';
    document.getElementById('message').value = '';
    
    // Log to console
    console.log('Contact form submitted:', {
        name,
        email,
        phone,
        subject,
        message
    });
}

// ========== SCROLL ANIMATIONS ==========
/**
 * Adds fade-in animation to elements as they scroll into view
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe watch cards for animation
document.addEventListener('DOMContentLoaded', () => {
    const watchCards = document.querySelectorAll('.watch-card');
    watchCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        card.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
    
    const valueCards = document.querySelectorAll('.value-card');
    valueCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        card.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
});

// ========== SCROLL TO TOP BUTTON ==========
/**
 * Creates and manages a "Scroll to Top" button
 * that appears when user scrolls down
 */
function createScrollToTopButton() {
    // Create button element
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '↑';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.setAttribute('aria-label', 'Scroll to top');
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .scroll-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: var(--primary-gold);
            color: var(--dark-bg);
            border: none;
            border-radius: 50%;
            font-size: 24px;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 999;
            box-shadow: 0 4px 15px rgba(212, 175, 55, 0.3);
        }
        
        .scroll-to-top.visible {
            opacity: 1;
            visibility: visible;
        }
        
        .scroll-to-top:hover {
            background: var(--dark-bg);
            color: var(--primary-gold);
            transform: translateY(-3px);
            box-shadow: 0 6px 20px rgba(212, 175, 55, 0.4);
        }
        
        @media (max-width: 768px) {
            .scroll-to-top {
                bottom: 20px;
                right: 20px;
                width: 45px;
                height: 45px;
                font-size: 20px;
            }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(scrollBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });
    
    // Scroll to top when clicked
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize scroll to top button
createScrollToTopButton();

// ========== IMAGE LAZY LOADING ==========
/**
 * Improves performance by lazy loading images
 * Images load only when they're about to enter viewport
 */
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src || img.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const lazyImages = document.querySelectorAll('img');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                }
                observer.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ========== ENHANCED HOVER EFFECTS ==========
/**
 * Adds enhanced hover effects to product cards
 * Creates a subtle parallax effect on mouse move
 */
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.watch-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
});

// ========== PAGE LOAD ANIMATION ==========
/**
 * Adds fade-in animation when page loads
 */
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ========== CONSOLE MESSAGE ==========
/**
 * Developer message in console
 */
console.log('%cChronos Elite', 'font-size: 24px; font-weight: bold; color: #D4AF37;');
console.log('%cLuxury Timepieces - Crafted with Excellence', 'font-size: 14px; color: #666;');
console.log('%c© 2024 All Rights Reserved', 'font-size: 12px; color: #999;');

// ========== UTILITY FUNCTIONS ==========

/**
 * Format currency for display
 * @param {number} amount - The amount to format
 * @returns {string} Formatted currency string
 */
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

/**
 * Debounce function for performance optimization
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ========== PERFORMANCE OPTIMIZATION ==========
// Optimize scroll event listeners
const optimizedScroll = debounce(() => {
    // Scroll-based animations can be added here
}, 100);

window.addEventListener('scroll', optimizedScroll);

// ========== ACCESSIBILITY ENHANCEMENTS ==========
/**
 * Adds keyboard navigation support
 */
document.addEventListener('keydown', (e) => {
    // ESC key closes mobile menu
    if (e.key === 'Escape') {
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
});

// ========== ERROR HANDLING ==========
/**
 * Global error handler for better user experience
 */
window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
});

// ========== INITIALIZATION ==========
console.log('Chronos Elite website initialized successfully ✓');

/* ===================================
   SHOPPING CART FUNCTIONALITY
   =================================== */

// ========== CART DATA MANAGEMENT ==========

/**
 * Get cart items from localStorage
 * @returns {Array} Array of cart items
 */
function getCartItems() {
    const cartData = localStorage.getItem('chronosCart');
    return cartData ? JSON.parse(cartData) : [];
}

/**
 * Save cart items to localStorage
 * @param {Array} items - Cart items to save
 */
function saveCartItems(items) {
    localStorage.setItem('chronosCart', JSON.stringify(items));
    updateCartCount();
}

/**
 * Add item to cart
 * @param {string} name - Product name
 * @param {number} price - Product price
 */
function addToCart(name, price) {
    let cart = getCartItems();
    
    // Check if item already exists
    const existingItemIndex = cart.findIndex(item => item.name === name);
    
    if (existingItemIndex > -1) {
        // Item exists, increase quantity
        cart[existingItemIndex].quantity += 1;
    } else {
        // New item, add to cart
        cart.push({
            name: name,
            price: price,
            quantity: 1,
            id: Date.now() // Unique ID for each cart entry
        });
    }
    
    saveCartItems(cart);
    
    // Show success message with animation
    showAddToCartMessage(name, cart.length);
    
    // Log for debugging
    console.log(`Added to cart: ${name} - $${price.toLocaleString()}`);
    console.log('Current cart:', cart);
}

/**
 * Show animated success message when item is added
 * @param {string} productName - Name of added product
 * @param {number} totalItems - Total number of items in cart
 */
function showAddToCartMessage(productName, totalItems) {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.cart-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">✓</span>
            <div class="notification-text">
                <strong>${productName}</strong> added to cart!
                <br>
                <small>Cart now has ${totalItems} item${totalItems > 1 ? 's' : ''}</small>
            </div>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">×</button>
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

/**
 * Remove item from cart
 * @param {number} itemId - ID of item to remove
 */
function removeFromCart(itemId) {
    let cart = getCartItems();
    cart = cart.filter(item => item.id !== itemId);
    saveCartItems(cart);
    
    // Reload cart display
    if (typeof displayCartItems === 'function') {
        displayCartItems();
    }
}

/**
 * Update item quantity
 * @param {number} itemId - ID of item to update
 * @param {number} newQuantity - New quantity value
 */
function updateQuantity(itemId, newQuantity) {
    let cart = getCartItems();
    const itemIndex = cart.findIndex(item => item.id === itemId);
    
    if (itemIndex > -1) {
        if (newQuantity <= 0) {
            removeFromCart(itemId);
        } else {
            cart[itemIndex].quantity = newQuantity;
            saveCartItems(cart);
            
            // Reload cart display
            if (typeof displayCartItems === 'function') {
                displayCartItems();
            }
        }
    }
}

/**
 * Clear entire cart
 */
function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        localStorage.removeItem('chronosCart');
        updateCartCount();
        
        // Reload cart display
        if (typeof displayCartItems === 'function') {
            displayCartItems();
        }
    }
}

/**
 * Update cart count in navigation
 */
function updateCartCount() {
    const cart = getCartItems();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Update all cart count elements
    const cartCountElements = document.querySelectorAll('#cart-count, #nav-cart-count');
    cartCountElements.forEach(element => {
        if (element) {
            element.textContent = totalItems;
        }
    });
}

// ========== CART PAGE DISPLAY ==========

/**
 * Display cart items on cart page
 */
function displayCartItems() {
    const cart = getCartItems();
    const cartItemsList = document.getElementById('cart-items-list');
    const emptyCart = document.getElementById('empty-cart');
    
    // Update cart count
    updateCartCount();
    
    if (cart.length === 0) {
        // Show empty cart message
        if (emptyCart) emptyCart.style.display = 'block';
        if (cartItemsList) cartItemsList.style.display = 'none';
        updateCartSummary(0, 0);
        return;
    }
    
    // Hide empty cart message
    if (emptyCart) emptyCart.style.display = 'none';
    if (cartItemsList) cartItemsList.style.display = 'block';
    
    // Generate cart items HTML
    let cartHTML = '';
    cart.forEach(item => {
        cartHTML += `
            <div class="cart-item">
                <div class="cart-item-details">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <p class="cart-item-price">$${item.price.toLocaleString()}</p>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-controls">
                        <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})" class="qty-btn">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})" class="qty-btn">+</button>
                    </div>
                    <p class="cart-item-total">$${(item.price * item.quantity).toLocaleString()}</p>
                    <button onclick="removeFromCart(${item.id})" class="remove-btn">Remove</button>
                </div>
            </div>
        `;
    });
    
    if (cartItemsList) {
        cartItemsList.innerHTML = cartHTML;
    }
    
    // Calculate and update totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + tax;
    
    updateCartSummary(subtotal, tax, total);
}

/**
 * Update cart summary (subtotal, tax, total)
 * @param {number} subtotal - Subtotal amount
 * @param {number} tax - Tax amount
 * @param {number} total - Total amount
 */
function updateCartSummary(subtotal, tax = 0, total = 0) {
    const subtotalElement = document.getElementById('subtotal');
    const taxElement = document.getElementById('tax');
    const totalElement = document.getElementById('total');
    
    if (subtotalElement) {
        subtotalElement.textContent = `$${subtotal.toLocaleString()}`;
    }
    if (taxElement) {
        taxElement.textContent = `$${tax.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    }
    if (totalElement) {
        totalElement.textContent = `$${total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    }
}

/**
 * Proceed to checkout
 */
function proceedToCheckout() {
    const cart = getCartItems();
    
    if (cart.length === 0) {
        alert('Your cart is empty! Please add some items before checkout.');
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;
    
    let orderSummary = '🛒 ORDER SUMMARY\n\n';
    orderSummary += '━━━━━━━━━━━━━━━━━━━━━━\n\n';
    
    cart.forEach((item, index) => {
        orderSummary += `${index + 1}. ${item.name}\n`;
        orderSummary += `   Qty: ${item.quantity} × $${item.price.toLocaleString()}\n`;
        orderSummary += `   Subtotal: $${(item.price * item.quantity).toLocaleString()}\n\n`;
    });
    
    orderSummary += '━━━━━━━━━━━━━━━━━━━━━━\n\n';
    orderSummary += `Subtotal: $${subtotal.toLocaleString()}\n`;
    orderSummary += `Tax (8%): $${tax.toFixed(2)}\n`;
    orderSummary += `Shipping: FREE\n\n`;
    orderSummary += `TOTAL: $${total.toFixed(2)}\n\n`;
    orderSummary += '━━━━━━━━━━━━━━━━━━━━━━\n\n';
    orderSummary += 'Thank you for shopping with Chronos Elite!\n';
    orderSummary += 'Your order will be processed shortly.';
    
    alert(orderSummary);
    
    // Optional: Clear cart after checkout
    // clearCart();
}

// ========== CART INITIALIZATION ==========

/**
 * Initialize cart functionality on page load
 */
function initializeCart() {
    // Update cart count on page load
    updateCartCount();
    
    // If on cart page, display items
    if (document.getElementById('cart-items-list')) {
        displayCartItems();
    }
}

// Initialize cart when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeCart);
} else {
    initializeCart();
}

console.log('Shopping cart system initialized ✓');

/* ===================================
   SEARCH DROPDOWN FUNCTIONALITY
   =================================== */

/**
 * Toggle search dropdown visibility
 */
function toggleSearchDropdown(event) {
    if (event) {
        event.stopPropagation();
    }
    const dropdown = document.getElementById('searchDropdown');
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const navIconItems = document.querySelectorAll('.nav-icon-item');
    const dropdown = document.getElementById('searchDropdown');
    
    let clickedInside = false;
    navIconItems.forEach(item => {
        if (item.contains(event.target)) {
            clickedInside = true;
        }
    });
    
    if (!clickedInside && dropdown) {
        dropdown.classList.remove('show');
    }
});

// Prevent dropdown from closing when clicking inside it
document.addEventListener('DOMContentLoaded', function() {
    const dropdown = document.getElementById('searchDropdown');
    if (dropdown) {
        dropdown.addEventListener('click', function(event) {
            // Links will work normally - just prevent closing on link click
            if (!event.target.closest('.category-link')) {
                event.stopPropagation();
            }
        });
    }
});

console.log('Search dropdown initialized ✓');