// ===================================
// DOM Elements
// ===================================
const navbar = document.getElementById('navbar');
const mobileToggle = document.getElementById('mobile-toggle');
const navMenu = document.getElementById('nav-menu');
const searchBtn = document.getElementById('search-btn');
const cartBtn = document.getElementById('cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const cartClose = document.getElementById('cart-close');
const cartOverlay = document.querySelector('.cart-overlay');
const quickViewModal = document.getElementById('quick-view-modal');
const modalClose = document.getElementById('modal-close');
const modalOverlay = document.querySelector('.modal-overlay');
const newsletterForm = document.getElementById('newsletter-form');
const contactForm = document.getElementById('contact-form');

// Cart elements
const cartItems = document.getElementById('cart-items');
const cartEmpty = document.getElementById('cart-empty');
const cartTotalAmount = document.getElementById('cart-total-amount');
const checkoutBtn = document.getElementById('checkout-btn');

// Modal elements
const modalProductImage = document.getElementById('modal-product-image');
const modalCategory = document.getElementById('modal-category');
const modalTitle = document.getElementById('modal-title');
const modalPrice = document.getElementById('modal-price');
const addToCartModal = document.getElementById('add-to-cart-modal');

// Navigation scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Update active nav link based on scroll position
    updateActiveNavLink();
});

// Mobile menu toggle
mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = mobileToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
    });
});

// Cart sidebar toggle
cartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('active');
});

cartClose.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
});

cartOverlay.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
});

// Quick View Modal
const quickViewButtons = document.querySelectorAll('.quick-view');
quickViewButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const productId = button.getAttribute('data-product');
        openQuickView(productId);
    });
});

function openQuickView(productId) {
    const productCard = document.querySelector(`.product-card[data-category]`);
    const products = [
        {
            id: 1,
            name: 'Air Max Pro',
            category: 'Running',
            price: '$189.00',
            image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop',
            rating: 4.8
        },
        {
            id: 2,
            name: 'Urban Green',
            category: 'Casual',
            price: '$159.00',
            image: 'https://images.unsplash.com/photo-1606107557042-79871cca9949?w=800&h=800&fit=crop',
            rating: 5.0
        },
        {
            id: 3,
            name: 'Performance X',
            category: 'Sports',
            price: '$219.00',
            image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&h=800&fit=crop',
            rating: 4.2
        },
        {
            id: 4,
            name: 'Collector\'s Edition',
            category: 'Limited Edition',
            price: '$399.00',
            image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&h=800&fit=crop',
            rating: 5.0
        },
        {
            id: 5,
            name: 'Speed Runner',
            category: 'Running',
            price: '$179.00',
            image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&h=800&fit=crop',
            rating: 4.7
        },
        {
            id: 6,
            name: 'Classic White',
            category: 'Casual',
            price: '$129.00',
            image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&h=800&fit=crop',
            rating: 4.5
        }
    ];
    
    const product = products.find(p => p.id == productId);
    if (product) {
        modalProductImage.src = product.image;
        modalCategory.textContent = product.category;
        modalTitle.textContent = product.name;
        modalPrice.textContent = product.price;
        
        quickViewModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

modalClose.addEventListener('click', closeQuickView);
modalOverlay.addEventListener('click', closeQuickView);

function closeQuickView() {
    quickViewModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Add to cart functionality
let cart = [];

const addToCartButtons = document.querySelectorAll('.add-to-cart');
addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const productId = button.getAttribute('data-product');
        addToCart(productId);
    });
});

addToCartModal.addEventListener('click', () => {
    addToCart(1); // Default for modal
    closeQuickView();
});

function addToCart(productId) {
    const products = [
        {
            id: 1,
            name: 'Air Max Pro',
            price: 189.00,
            image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop'
        },
        {
            id: 2,
            name: 'Urban Green',
            price: 159.00,
            image: 'https://images.unsplash.com/photo-1606107557042-79871cca9949?w=200&h=200&fit=crop'
        },
        {
            id: 3,
            name: 'Performance X',
            price: 219.00,
            image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=200&h=200&fit=crop'
        },
        {
            id: 4,
            name: 'Collector\'s Edition',
            price: 399.00,
            image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=200&h=200&fit=crop'
        },
        {
            id: 5,
            name: 'Speed Runner',
            price: 179.00,
            image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=200&h=200&fit=crop'
        },
        {
            id: 6,
            name: 'Classic White',
            price: 129.00,
            image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=200&h=200&fit=crop'
        }
    ];
    
    const product = products.find(p => p.id == productId);
    if (product) {
        const existingItem = cart.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        
        updateCart();
        cartSidebar.classList.add('active');
        
        // Show notification
        showNotification('Product added to cart!');
    }
}

function updateCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = '';
        cartEmpty.style.display = 'flex';
        cartTotalAmount.textContent = '$0.00';
        document.querySelector('.cart-count').textContent = '0';
    } else {
        cartEmpty.style.display = 'none';
        renderCartItems();
        updateCartTotal();
    }
}

function renderCartItems() {
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item" style="display: flex; gap: 16px; padding: 16px 0; border-bottom: 1px solid var(--gray-light);">
            <img src="${item.image}" alt="${item.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;">
            <div style="flex: 1;">
                <h4 style="font-size: 16px; margin-bottom: 8px;">${item.name}</h4>
                <p style="color: var(--secondary-color); font-weight: 600;">$${item.price.toFixed(2)}</p>
                <div style="display: flex; align-items: center; gap: 12px; margin-top: 8px;">
                    <button onclick="updateQuantity(${item.id}, -1)" style="width: 28px; height: 28px; border: 1px solid var(--gray-light); border-radius: 4px; background: white;">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)" style="width: 28px; height: 28px; border: 1px solid var(--gray-light); border-radius: 4px; background: white;">+</button>
                    <button onclick="removeFromCart(${item.id})" style="margin-left: auto; color: var(--error); font-size: 14px;">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = totalItems;
}

function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalAmount.textContent = `$${total.toFixed(2)}`;
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--success);
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Filter products
const filterTabs = document.querySelectorAll('.filter-tab');
const productCards = document.querySelectorAll('.product-card');

filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        const filter = tab.getAttribute('data-filter');
        
        productCards.forEach(card => {
            const category = card.getAttribute('data-category');
            if (filter === 'all' || category === filter) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.5s ease';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Testimonials slider
const testimonialCards = document.querySelectorAll('.testimonial-card');
const testimonialDots = document.querySelectorAll('.dot');
let currentTestimonial = 0;

testimonialDots.forEach(dot => {
    dot.addEventListener('click', () => {
        const index = parseInt(dot.getAttribute('data-index'));
        showTestimonial(index);
    });
});

function showTestimonial(index) {
    testimonialCards.forEach(card => card.classList.remove('active'));
    testimonialDots.forEach(dot => dot.classList.remove('active'));
    
    testimonialCards[index].classList.add('active');
    testimonialDots[index].classList.add('active');
    currentTestimonial = index;
}

// Auto-rotate testimonials
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}, 5000);

// Stats counter animation
const statNumbers = document.querySelectorAll('.stat-number');
let statsAnimated = false;

function animateStats() {
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                stat.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                stat.textContent = target + '+';
            }
        };
        
        updateCounter();
    });
}

// Intersection Observer for stats animation
const statsSection = document.querySelector('.stats');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            animateStats();
            statsAnimated = true;
        }
    });
}, { threshold: 0.5 });

statsObserver.observe(statsSection);

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId !== '#') {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Update active nav link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 80;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Form submissions
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showNotification('Thank you for subscribing!');
    newsletterForm.reset();
});

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showNotification('Message sent successfully!');
    contactForm.reset();
});

// Size selector in modal
const sizeOptions = document.querySelectorAll('.size-option');
sizeOptions.forEach(option => {
    option.addEventListener('click', () => {
        sizeOptions.forEach(opt => opt.classList.remove('active'));
        option.classList.add('active');
    });
});

// Checkout button
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
    } else {
        showNotification('Proceeding to checkout...');
        // Here you would redirect to checkout page
    }
});

// Search button (placeholder functionality)
searchBtn.addEventListener('click', () => {
    showNotification('Search feature coming soon!');
});

// Parallax effect for hero shoe
window.addEventListener('scroll', () => {
    const heroShoe = document.getElementById('hero-shoe');
    const scrolled = window.scrollY;
    if (heroShoe && scrolled < window.innerHeight) {
        heroShoe.style.transform = `translateY(${scrolled * 0.3}px) rotate(-5deg)`;
    }
});

// Initialize
updateCart();
console.log('STRIDE - Premium Footwear Website Loaded Successfully! 🚀');
