/*
 * OSTA INTERIOR DESIGNS - Premium Furniture Sales Page
 * 
 * TEMPLATE REUSE INSTRUCTIONS:
 * To use this template for another furniture business:
 * 1. Update BRAND_CONFIG object below with new business details
 * 2. Update PRODUCTS array with new product data and images
 * 3. Update phone number in all WhatsApp links (wa.me format)
 * 4. Update image paths to match your assets folder
 * 5. Update brand name in HTML/CSS (search and replace)
 */

// ============================================
// CONFIGURATION (CUSTOMIZE FOR OTHER BRANDS)
// ============================================
const BRAND_CONFIG = {
    name: 'OSTA INTERIOR DESIGNS',
    phone: '254743524442', // WhatsApp format (no +, no spaces)
    displayPhone: '+254 743 524 442',
    email: 'info@ostafurniture.co.ke',
    location: 'Kasarani, Nairobi, Kenya'
};

// ============================================
// PRODUCT DATA
// ============================================
const PRODUCTS = [
    // SOFA SETS
    {
        id: 'sofa1',
        name: 'Premium Sofa Set 1',
        category: 'sofa',
        price: 110000,
        image: 'images/1sofa.png',
        highlights: ['Premium fabric upholstery', 'Comfortable cushions', 'Modern design'],
        badge: 'Best Seller',
        description: 'Crafted with premium materials and attention to detail. This sofa set combines comfort with elegant design. Perfect for your living room. Delivery available across Nairobi and selected areas. Custom color options available on request.'
    },
    {
        id: 'sofa2',
        name: 'Elegant Sofa Set 2',
        category: 'sofa',
        price: 65000,
        image: 'images/2sofa.png',
        highlights: ['Durable construction', 'Easy maintenance', 'Spacious seating'],
        description: 'A perfect blend of style and functionality. Quality finish ensures longevity. Available in multiple color options. Delivery arranged within Nairobi and selected areas. Pay on delivery options available.'
    },
    {
        id: 'sofa3',
        name: 'Comfort Sofa Set 3',
        category: 'sofa',
        price: 55000,
        image: 'images/3sofa.png',
        highlights: ['Comfort-focused design', 'Quality materials', 'Stylish finish'],
        description: 'Designed for maximum comfort without compromising on style. Quality materials ensure durability. Delivery can be arranged. Contact us for custom options and color choices.'
    },
    {
        id: 'sofa5',
        name: 'Modern Sofa Set 5',
        category: 'sofa',
        price: 50000,
        image: 'images/5sofa.png',
        highlights: ['Contemporary style', 'Compact design', 'Affordable luxury'],
        description: 'Modern design that fits any space. Quality construction with premium finish. Available for delivery. Custom sizing available on request for selected areas.'
    },
    {
        id: 'sofa6',
        name: 'Luxury Sofa Set 6',
        category: 'sofa',
        price: 60000,
        image: 'images/6sofa.png',
        highlights: ['Luxury feel', 'Premium quality', 'Elegant design'],
        badge: 'Hot Deal',
        description: 'Experience luxury with this premium sofa set. Quality materials and superior craftsmanship. Delivery available. Limited daily slots, book early to secure your order.'
    },
    
    // COFFEE TABLES
    {
        id: 'coffee1',
        name: 'Modern Coffee Table 1',
        category: 'coffee',
        price: 12000,
        image: 'images/coffee1.jpg',
        highlights: ['Sleek design', 'Durable surface', 'Perfect height'],
        description: 'A stylish addition to your living room. Quality finish that withstands daily use. Delivery available. Multiple finish options available on request.'
    },
    {
        id: 'coffee2',
        name: 'Elegant Coffee Table 2',
        category: 'coffee',
        price: 13500,
        image: 'images/coffee2.jpg',
        highlights: ['Elegant style', 'Quality materials', 'Easy to clean'],
        description: 'Elegant design that complements any decor. Quality materials ensure long-lasting beauty. Delivery arranged within Nairobi and selected areas.'
    },
    {
        id: 'coffee3',
        name: 'Premium Coffee Table 3',
        category: 'coffee',
        price: 14000,
        image: 'images/coffee3.jpg',
        highlights: ['Premium finish', 'Sturdy construction', 'Versatile design'],
        description: 'Premium quality coffee table with superior finish. Built to last with quality materials. Delivery available. Custom sizing options for selected clients.'
    },
    {
        id: 'coffee4',
        name: 'Contemporary Coffee Table 4',
        category: 'coffee',
        price: 15000,
        image: 'images/coffee4.jpg',
        highlights: ['Contemporary style', 'Quality build', 'Modern appeal'],
        description: 'Contemporary design that enhances your space. Quality construction with attention to detail. Delivery can be arranged. Contact for more design options.'
    },
    {
        id: 'coffee5',
        name: 'Stylish Coffee Table 5',
        category: 'coffee',
        price: 16000,
        image: 'images/coffee 5.jpg',
        highlights: ['Stylish design', 'Premium quality', 'Perfect proportions'],
        badge: 'Hot Deal',
        description: 'Stylish coffee table with premium quality finish. Perfect proportions for any living space. Delivery available across Nairobi. Limited availability.'
    },
    
    // BEDS
    {
        id: 'bed1',
        name: 'Premium Bed 1',
        category: 'bed',
        price: 55000,
        image: 'images/bed1.png',
        highlights: ['Premium finish', 'Sturdy frame', 'Comfortable design'],
        badge: 'Best Seller',
        description: 'Quality bed frame designed for comfort and durability. Premium finish that complements any bedroom. Delivery available. Custom sizing options available.'
    },
    {
        id: 'bed2',
        name: 'Elegant Bed 2',
        category: 'bed',
        price: 55000,
        image: 'images/bed2.png',
        highlights: ['Elegant design', 'Quality materials', 'Spacious'],
        description: 'Elegant bed design that transforms your bedroom. Quality materials ensure longevity. Delivery arranged within Nairobi and selected areas.'
    },
    {
        id: 'bed3',
        name: 'Modern Bed 3',
        category: 'bed',
        price: 30000,
        image: 'images/bed3.jpg',
        highlights: ['Modern style', 'Affordable', 'Quality finish'],
        description: 'Modern bed design at an affordable price. Quality finish without compromising on style. Delivery available. Perfect for contemporary bedrooms.'
    },
    {
        id: 'bed5',
        name: 'Comfort Bed 5',
        category: 'bed',
        price: 30000,
        image: 'images/bed 5.jpg',
        highlights: ['Comfort-focused', 'Durable', 'Stylish'],
        description: 'Comfort-focused design with quality construction. Durable materials ensure long-term use. Delivery can be arranged. Contact for customization options.'
    },
    {
        id: 'bed6',
        name: 'Premium Bed 6',
        category: 'bed',
        price: 30000,
        image: 'images/bed6.jpg',
        highlights: ['Premium quality', 'Elegant design', 'Great value'],
        description: 'Premium quality bed at great value. Elegant design that suits any bedroom style. Delivery available. Limited daily slots for delivery.'
    },
    {
        id: 'bed8',
        name: 'Stylish Bed 8',
        category: 'bed',
        price: 30000,
        image: 'images/bed8.jpg',
        highlights: ['Stylish design', 'Quality build', 'Affordable luxury'],
        description: 'Stylish bed design offering affordable luxury. Quality build with attention to detail. Delivery arranged. Pay on delivery options available in Nairobi.'
    },
    
    // DINING TABLES
    {
        id: 'osta1',
        name: 'Premium Dining Set 1',
        category: 'dining',
        price: 70000,
        image: 'images/osta1.png',
        highlights: ['Premium finish', 'Spacious design', 'Quality materials'],
        badge: 'Hot Deal',
        description: 'Premium dining set perfect for family gatherings. Quality materials and superior finish. Delivery available. Custom sizing available for selected clients.'
    },
    {
        id: 'osta2',
        name: 'Elegant Dining Set 2',
        category: 'dining',
        price: 40000,
        image: 'images/osta2.png',
        highlights: ['Elegant style', 'Compact design', 'Great value'],
        description: 'Elegant dining set that fits perfectly in any space. Compact design without compromising on style. Delivery arranged within Nairobi and selected areas.'
    },
    {
        id: 'osta3',
        name: 'Modern Dining Set 3',
        category: 'dining',
        price: 64000,
        image: 'images/osta3.jpg',
        highlights: ['Modern design', 'Quality finish', 'Durable construction'],
        description: 'Modern dining set with quality finish. Durable construction ensures years of use. Delivery available. Contact for custom color and finish options.'
    },
    {
        id: 'osta5',
        name: 'Premium Dining Set 5',
        category: 'dining',
        price: 62000,
        image: 'images/osta 5.jpg',
        highlights: ['Premium quality', 'Stylish design', 'Perfect for entertaining'],
        description: 'Premium quality dining set perfect for entertaining. Stylish design with quality materials. Delivery can be arranged. Limited availability, book early.'
    }
];

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Format price in Kenyan Shillings
 */
function formatPrice(price) {
    return new Intl.NumberFormat('en-KE', {
        style: 'currency',
        currency: 'KES',
        minimumFractionDigits: 0
    }).format(price);
}

/**
 * Build WhatsApp link with prefilled message
 */
function buildWhatsAppLink(productName, price, category) {
    const message = `Hi OSTA INTERIOR DESIGNS, I'm interested in ${productName} (${category}) priced at KES ${price.toLocaleString()}. Please confirm availability and delivery to my location.`;
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${BRAND_CONFIG.phone}?text=${encodedMessage}`;
}

/**
 * Get category display name
 */
function getCategoryDisplayName(category) {
    const categoryMap = {
        'sofa': 'Sofa Set',
        'dining': 'Dining Set',
        'coffee': 'Coffee Table',
        'bed': 'Bed'
    };
    return categoryMap[category] || category;
}

// ============================================
// DOM ELEMENTS
// ============================================
const productsGrid = document.getElementById('productsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const nav = document.getElementById('nav');
const header = document.getElementById('header');
const reviewsCarousel = document.getElementById('reviewsCarousel');
const carouselDots = document.getElementById('carouselDots');
const carouselPrev = document.getElementById('carouselPrev');
const carouselNext = document.getElementById('carouselNext');

// ============================================
// PRODUCT FILTERING
// ============================================
let currentFilter = 'all';

function renderProducts(filter = 'all') {
    const filteredProducts = filter === 'all' 
        ? PRODUCTS 
        : PRODUCTS.filter(product => product.category === filter);
    
    productsGrid.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<p style="text-align: center; grid-column: 1 / -1; padding: 3rem; color: var(--text-light);">No products found in this category.</p>';
        return;
    }
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
    
    // Lazy load images
    lazyLoadImages();
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.category = product.category;
    
    const categoryDisplay = getCategoryDisplayName(product.category);
    
    const badgeHTML = product.badge 
        ? `<div class="product-badge">${product.badge}</div>` 
        : '';
    
    const highlightsHTML = product.highlights
        .map(highlight => `<li>${highlight}</li>`)
        .join('');
    
    card.innerHTML = `
        <div class="product-image-wrapper">
            ${badgeHTML}
            <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
        </div>
        <div class="product-content">
            <h3 class="product-name">${product.name}</h3>
            <div class="product-price">${formatPrice(product.price)}</div>
            <ul class="product-highlights">
                ${highlightsHTML}
            </ul>
            <button class="product-details-toggle" data-product-id="${product.id}">
                View Details <span class="toggle-icon">▼</span>
            </button>
            <div class="product-details" id="details-${product.id}">
                <div class="product-details-content">
                    <p>${product.description}</p>
                </div>
            </div>
            <a href="${buildWhatsAppLink(product.name, product.price, categoryDisplay)}" 
               target="_blank" 
               class="btn btn-product">
                Order on WhatsApp
            </a>
        </div>
    `;
    
    // Add accordion toggle functionality
    const toggleBtn = card.querySelector('.product-details-toggle');
    const detailsDiv = card.querySelector('.product-details');
    
    toggleBtn.addEventListener('click', () => {
        const isOpen = detailsDiv.classList.contains('open');
        
        if (isOpen) {
            detailsDiv.classList.remove('open');
            toggleBtn.querySelector('.toggle-icon').textContent = '▼';
        } else {
            detailsDiv.classList.add('open');
            toggleBtn.querySelector('.toggle-icon').textContent = '▲';
        }
    });
    
    return card;
}

// Filter button event listeners
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active state
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Get filter value
        const filter = btn.dataset.category;
        currentFilter = filter;
        
        // Render filtered products
        renderProducts(filter);
        
        // Scroll to products section
        document.getElementById('products').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// ============================================
// MOBILE MENU TOGGLE
// ============================================
if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
    
    // Close menu when clicking nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        });
    });
}

// ============================================
// STICKY HEADER
// ============================================
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.12)';
    } else {
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    }
    
    lastScroll = currentScroll;
});

// ============================================
// REVIEWS CAROUSEL
// ============================================
let currentSlide = 0;
const totalSlides = 4;
let carouselInterval;
const carouselSpeed = 4000; // 4 seconds

function initCarousel() {
    // Create dots
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot';
        if (i === 0) dot.classList.add('active');
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => goToSlide(i));
        carouselDots.appendChild(dot);
    }
    
    // Navigation buttons
    if (carouselPrev) {
        carouselPrev.addEventListener('click', () => {
            goToSlide(currentSlide - 1);
            resetCarouselInterval();
        });
    }
    
    if (carouselNext) {
        carouselNext.addEventListener('click', () => {
            goToSlide(currentSlide + 1);
            resetCarouselInterval();
        });
    }
    
    // Pause on hover
    if (reviewsCarousel && reviewsCarousel.parentElement) {
        reviewsCarousel.parentElement.addEventListener('mouseenter', () => {
            clearInterval(carouselInterval);
        });
        
        reviewsCarousel.parentElement.addEventListener('mouseleave', () => {
            startCarouselInterval();
        });
    }
    
    // Start auto-play
    startCarouselInterval();
}

function goToSlide(index) {
    if (index < 0) {
        currentSlide = totalSlides - 1;
    } else if (index >= totalSlides) {
        currentSlide = 0;
    } else {
        currentSlide = index;
    }
    
    // Update carousel position (slide to the right)
    reviewsCarousel.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Update dots
    const dots = document.querySelectorAll('.carousel-dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

function startCarouselInterval() {
    clearInterval(carouselInterval);
    carouselInterval = setInterval(() => {
        goToSlide(currentSlide + 1);
    }, carouselSpeed);
}

function resetCarouselInterval() {
    clearInterval(carouselInterval);
    startCarouselInterval();
}

// ============================================
// LAZY LOADING IMAGES
// ============================================
function lazyLoadImages() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

// ============================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            const headerOffset = 100;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Render initial products
    renderProducts('all');
    
    // Initialize carousel
    if (reviewsCarousel && carouselDots) {
        initCarousel();
    }
    
    // Set up category navigation
    const categorySections = {
        'sofas': 'sofa',
        'dining': 'dining',
        'coffee': 'coffee',
        'beds': 'bed'
    };
    
    document.querySelectorAll('.nav-link[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            const sectionId = href.substring(1);
            
            if (categorySections[sectionId]) {
                e.preventDefault();
                const filterBtn = document.querySelector(`[data-category="${categorySections[sectionId]}"]`);
                if (filterBtn) {
                    filterBtn.click();
                }
            }
        });
    });
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================
// Throttle scroll events
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            // Scroll-based animations can be added here
            ticking = false;
        });
        ticking = true;
    }
});
