// Theme Toggle Functionality
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
const html = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    
    // Add a subtle animation to the toggle button
    themeToggle.style.transform = 'scale(0.9)';
    setTimeout(() => {
        themeToggle.style.transform = '';
    }, 150);
});

function updateThemeIcon(theme) {
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// Fade-in Animation on Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards for fade-in animation
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        // Set initial state
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.8s ease ${index * 0.1}s, transform 0.8s ease ${index * 0.1}s`;
        
        // Observe the card
        observer.observe(card);
    });
    
    // Animate header elements
    const headerElements = document.querySelectorAll('header h1, .theme-toggle');
    headerElements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Add parallax effect to animated background on scroll
let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
    const animatedBg = document.querySelector('.animated-bg');
    const scrollY = window.scrollY;
    const scrollDelta = scrollY - lastScrollY;
    
    if (animatedBg) {
        const currentTransform = animatedBg.style.transform || 'translateY(0px)';
        const currentY = parseInt(currentTransform.match(/-?\d+/) || [0]) || 0;
        const newY = currentY + scrollDelta * 0.1;
        animatedBg.style.transform = `translateY(${newY}px)`;
    }
    
    lastScrollY = scrollY;
});

// Add ripple effect to card buttons
document.querySelectorAll('.card-button').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add CSS for ripple effect dynamically
const style = document.createElement('style');
style.textContent = `
    .card-button {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Active Link Management
const sections = document.querySelectorAll('section, header[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLink() {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');

        if (scrollY >= sectionTop - 200 && scrollY < sectionTop + sectionHeight - 200) {
            current = sectionId || 'home';
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${current}` || (current === 'home' && href === '#home')) {
            link.classList.add('active');
        }
    });
}

// Smooth scroll for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetSection.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Update active link on scroll
window.addEventListener('scroll', updateActiveLink);
window.addEventListener('load', updateActiveLink);

// Product Details Modal
const modal = document.getElementById('product-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.querySelector('.close-modal');

const productDetails = {
    laptop: {
        icon: '💻',
        title: 'Laptop Pro X1',
        description: 'The Laptop Pro X1 is a powerhouse designed for professionals who demand uncompromising performance. Built with cutting-edge technology, it delivers exceptional speed, stunning visuals, and unmatched reliability.',
        specs: [
            'Intel Core i9-13900HX Processor (24 cores)',
            '32GB DDR5 RAM (upgradeable to 64GB)',
            '1TB NVMe PCIe 4.0 SSD',
            'NVIDIA RTX 4080 16GB GDDR6',
            '16" 4K OLED Display (3840x2400)',
            '120Hz Refresh Rate with G-Sync',
            'Thunderbolt 4, USB-C, HDMI 2.1',
            'Wi-Fi 6E and Bluetooth 5.3',
            '99Wh Battery with Fast Charging',
            'Premium Aluminum Build'
        ],
        price: '$2,499'
    },
    smartphone: {
        icon: '📱',
        title: 'SmartPhone Ultra',
        description: 'Experience the future of mobile technology with the SmartPhone Ultra. Featuring a revolutionary camera system, lightning-fast performance, and a display that brings content to life like never before.',
        specs: [
            'Snapdragon 8 Gen 3 Processor',
            '12GB LPDDR5X RAM',
            '256GB/512GB/1TB Storage Options',
            '200MP Main Camera with OIS',
            '50MP Ultra-Wide & 50MP Telephoto',
            '8K Video Recording at 30fps',
            '6.8" AMOLED Display (3200x1440)',
            '120Hz Adaptive Refresh Rate',
            '5000mAh Battery with 100W Fast Charging',
            'Wireless Charging & Reverse Charging',
            '5G Connectivity (Sub-6GHz & mmWave)',
            'IP68 Water & Dust Resistance'
        ],
        price: '$999'
    },
    headphones: {
        icon: '🎧',
        title: 'Audio Pro Max',
        description: 'Immerse yourself in pristine audio quality with the Audio Pro Max. These premium wireless headphones combine advanced noise cancellation technology with studio-grade sound reproduction for an unparalleled listening experience.',
        specs: [
            'Active Noise Cancellation (ANC) Technology',
            '30-Hour Battery Life (ANC On)',
            '40-Hour Battery Life (ANC Off)',
            'Quick Charge: 10 min = 3 hours playback',
            'Bluetooth 5.3 with Multipoint Connection',
            'Hi-Fi Audio with 40mm Drivers',
            'Spatial Audio with Head Tracking',
            'Transparency Mode for Ambient Sound',
            'Premium Memory Foam Ear Cushions',
            'Foldable Design with Travel Case',
            'Touch Controls & Voice Assistant Support',
            'Studio-Quality Microphone Array'
        ],
        price: '$349'
    }
};

window.showProductDetails = function(productId) {
    const product = productDetails[productId];
    if (!product) return;

    modalBody.innerHTML = `
        <div class="product-details">
            <div class="detail-icon">${product.icon}</div>
            <h3>${product.title}</h3>
            <p class="detail-description">${product.description}</p>
            <div class="detail-specs">
                <h4>Specifications:</h4>
                <ul>
                    ${product.specs.map(spec => `<li>${spec}</li>`).join('')}
                </ul>
            </div>
            <div class="detail-price">${product.price}</div>
            <button class="detail-button" onclick="closeProductModal()">Add to Cart</button>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
};

window.closeProductModal = function() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
};

if (closeModal) {
    closeModal.addEventListener('click', window.closeProductModal);
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        window.closeProductModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        window.closeProductModal();
    }
});

