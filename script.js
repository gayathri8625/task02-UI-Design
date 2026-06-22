/* ===================================================
   JavaScript for Interactive Components
   =================================================== */

// Global shopping cart
let cartCount = 0;
let cartItems = [];

// ===== Toast Notification System =====
function showToast(message, type = 'success', duration = 2500) {
    const toast = document.createElement('div');
    
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#FBBF24' : type === 'error' ? '#0F172A' : type === 'warning' ? '#F59E0B' : '#1D4ED8'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 9999;
        animation: slideInRight 0.3s ease forwards;
        font-weight: 600;
        max-width: 350px;
        line-height: 1.5;
    `;
    
    toast.innerHTML = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// ===== Hamburger Menu Toggle =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger) {
    hamburger.addEventListener('click', function(e) {
        e.stopPropagation();
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });
}

// Close mobile menu when a link is clicked
const mobileLinks = document.querySelectorAll('.navbar-menu-mobile .navbar-link');
mobileLinks.forEach(link => {
    link.addEventListener('click', function() {
        if (hamburger) {
            hamburger.classList.remove('active');
        }
        mobileMenu.classList.remove('active');
    });
});

// ===== Modal Functions =====
function openModal() {
    const modal = document.getElementById('modal');
    const modalOverlay = document.getElementById('modalOverlay');
    
    if (modal) {
        modal.classList.add('active');
    }
    if (modalOverlay) {
        modalOverlay.classList.add('active');
    }
}

function closeModal() {
    const modal = document.getElementById('modal');
    const modalOverlay = document.getElementById('modalOverlay');
    
    if (modal) {
        modal.classList.remove('active');
    }
    if (modalOverlay) {
        modalOverlay.classList.remove('active');
    }
}

// Close modal when Escape key is pressed
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// ===== All Button Click Handlers =====
document.addEventListener('DOMContentLoaded', function() {
    
    // "Get Started" button in hero - Navigate to Components
    const heroButton = document.querySelector('.hero .btn-primary');
    if (heroButton) {
        heroButton.addEventListener('click', function(e) {
            e.preventDefault();
            showToast('🚀 Navigating to Components...', 'info');
            setTimeout(() => {
                window.location.href = '#buttons';
                showToast('✅ Components section loaded!', 'success');
            }, 1000);
        });
    }
    
    // Card "Add to Cart" buttons - Add item and show confirmation
    const cartButtons = document.querySelectorAll('.card-btn');
    cartButtons.forEach((btn) => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const productCard = this.closest('.card-body');
            const productTitle = productCard.querySelector('.card-title').textContent;
            const priceText = productCard.querySelector('.card-price').textContent.trim();
            const price = parseFloat(priceText.match(/\$?([\d.]+)/)[1]) || 0;
            
            // Add to cart
            cartItems.push({
                name: productTitle,
                price: price,
                timestamp: new Date().toLocaleTimeString()
            });
            cartCount++;
            
            // Save to localStorage
            localStorage.setItem('cartItems', JSON.stringify(cartItems));
            localStorage.setItem('cartCount', cartCount);
            localStorage.setItem('totalPrice', cartItems.reduce((sum, item) => sum + item.price, 0));
            
            // Visual feedback
            const originalText = this.textContent;
            const originalBg = this.style.backgroundColor;
            
            this.textContent = '✓ Added!';
            this.style.backgroundColor = '#10B981';
            
            showToast(`🛒 ${productTitle} added to cart!`, 'success');
            
            // Navigate to checkout after 1.5 seconds
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = originalBg;
                showToast(`📦 Redirecting to checkout with ${cartCount} items...`, 'info');
                
                setTimeout(() => {
                    // Navigate to checkout page
                    window.location.href = 'checkout.html';
                }, 800);
            }, 1500);
        });
    });
    
    // Modal trigger buttons - Open modal
    const modalTriggers = document.querySelectorAll('.modal-trigger');
    modalTriggers.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            openModal();
            showToast('📋 Information modal opened', 'info');
        });
    });
    
    // Modal close button
    const modalClose = document.querySelector('.modal-close');
    if (modalClose) {
        modalClose.addEventListener('click', function(e) {
            e.preventDefault();
            closeModal();
            showToast('✓ Modal closed', 'info');
        });
    }
    
    // Modal overlay click to close
    const modalOverlay = document.getElementById('modalOverlay');
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
    }
    
    // Modal cancel button - Close and show message
    const cancelBtn = document.querySelector('.modal-btn-cancel');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function(e) {
            e.preventDefault();
            closeModal();
            showToast('❌ Action cancelled', 'warning');
        });
    }
    
    // Modal confirm button - Confirm action and navigate
    const confirmBtn = document.querySelector('.modal-btn-confirm');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const originalText = this.textContent;
            const originalBg = this.style.backgroundColor;
            
            this.textContent = '✓ Confirmed!';
            this.style.backgroundColor = '#10B981';
            
            showToast('✅ Action confirmed! Redirecting...', 'success');
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = originalBg;
                closeModal();
                window.location.href = 'success.html';
            }, 1000);
        });
    }
    
    // "Email Us" button - Open email or contact page
    document.querySelectorAll('.btn-primary').forEach(btn => {
        if (btn.textContent.includes('Email')) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                showToast('📧 Opening contact form...', 'info');
                
                setTimeout(() => {
                    // Navigate to contact page
                    window.location.href = 'contact.html';
                }, 600);
            });
        }
    });
    
    // "Follow on Twitter" button - Open Twitter
    document.querySelectorAll('.btn-secondary').forEach(btn => {
        if (btn.textContent.includes('Follow')) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                showToast('🐦 Opening Twitter...', 'info');
                
                setTimeout(() => {
                    window.open('https://twitter.com', '_blank');
                    showToast('✓ Twitter opened in new tab', 'success');
                }, 600);
            });
        }
    });
    
    // Showcase buttons in buttons section - Navigate to demo
    document.querySelectorAll('.buttons-container .btn').forEach((btn) => {
        if (!btn.disabled) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                
                const buttonClass = Array.from(this.classList).find(cls => cls.startsWith('btn-'));
                const buttonType = buttonClass ? buttonClass.replace('btn-', '').toUpperCase() : 'Button';
                
                showToast(`${buttonType} button - Opening demo page...`, 'info');
                
                setTimeout(() => {
                    // Navigate to specific demo page
                    window.location.href = 'buttons.html';
                }, 600);
            });
        }
    });
    
    // Disabled button feedback
    document.querySelectorAll('.btn:disabled').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            showToast('⛔ This button is currently disabled', 'error');
        });
    });
});

// ===== Smooth Scrolling for Navigation Links =====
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

// ===== Fade-in Animation on Page Load =====
window.addEventListener('load', function() {
    const fadeElements = document.querySelectorAll('section');
    fadeElements.forEach((element, index) => {
        element.style.animation = `fadeIn 0.8s ease forwards`;
        element.style.animationDelay = `${index * 0.15}s`;
    });
});

// ===== Active Navigation Link on Scroll =====
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 100 && window.pageYOffset < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});
