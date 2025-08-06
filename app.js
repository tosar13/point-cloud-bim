// Point Cloud Stitching for Scan to BIM - JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize navigation
    initNavigation();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize intersection observer for active nav links
    initIntersectionObserver();
    
    // Initialize accordion functionality
    initAccordion();
    
    // Add smooth scrolling to all navigation links
    const navLinks = document.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
    
    // Initialize enhanced features
    enhanceAccordionAccessibility();
    initScrollProgress();
    initParallaxEffect();
    initImageLoading();
});

// Smooth scroll to section function
function scrollToSection(sectionId) {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
        const navHeight = document.querySelector('.nav').offsetHeight;
        const targetPosition = targetElement.offsetTop - navHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Initialize accordion functionality
function initAccordion() {
    const accordionHeaders = document.querySelectorAll('.pipeline__stage-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            toggleAccordion(this);
        });
    });
}

// Toggle accordion function for pipeline stages
function toggleAccordion(element) {
    const stage = element.closest('.pipeline__stage');
    const details = stage.querySelector('.pipeline__stage-details');
    const icon = stage.querySelector('.pipeline__stage-icon');
    const isActive = stage.classList.contains('active');
    
    // Close all other stages first
    const allStages = document.querySelectorAll('.pipeline__stage');
    allStages.forEach(s => {
        if (s !== stage) {
            s.classList.remove('active');
            const otherIcon = s.querySelector('.pipeline__stage-icon');
            if (otherIcon) {
                otherIcon.textContent = '+';
                otherIcon.style.transform = 'rotate(0deg)';
            }
        }
    });
    
    // Toggle current stage
    if (isActive) {
        stage.classList.remove('active');
        if (icon) {
            icon.textContent = '+';
            icon.style.transform = 'rotate(0deg)';
        }
    } else {
        stage.classList.add('active');
        if (icon) {
            icon.textContent = '×';
            icon.style.transform = 'rotate(45deg)';
        }
    }
    
    // Update ARIA attributes
    const isNowActive = stage.classList.contains('active');
    element.setAttribute('aria-expanded', isNowActive.toString());
    
    // Add animation class
    if (details) {
        details.style.transition = 'max-height 0.3s ease-out';
        if (isNowActive) {
            details.style.maxHeight = details.scrollHeight + 'px';
        } else {
            details.style.maxHeight = '0px';
        }
    }
}

// Initialize navigation functionality
function initNavigation() {
    const nav = document.getElementById('navigation');
    
    // Handle navigation background on scroll
    const optimizedScrollHandler = debounce(function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 50) {
            nav.classList.add('nav--scrolled');
        } else {
            nav.classList.remove('nav--scrolled');
        }
    }, 10);
    
    window.addEventListener('scroll', optimizedScrollHandler);
}

// Initialize intersection observer for active navigation links
function initIntersectionObserver() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link');
    
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                
                // Remove active class from all nav links
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });
                
                // Add active class to corresponding nav link
                const activeLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Initialize scroll animations
function initScrollAnimations() {
    const animationElements = document.querySelectorAll('.overview__card, .practices__category, .benefits__card, .pipeline__stage');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1
    };
    
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                // Remove observer after animation to prevent re-triggering
                animationObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animationElements.forEach(element => {
        animationObserver.observe(element);
    });
}

// Add scroll progress indicator
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.innerHTML = '<div class="scroll-progress__bar"></div>';
    document.body.appendChild(progressBar);
    
    const progressBarFill = progressBar.querySelector('.scroll-progress__bar');
    
    window.addEventListener('scroll', debounce(() => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollProgress = (scrollTop / scrollHeight) * 100;
        
        progressBarFill.style.width = scrollProgress + '%';
    }, 10));
}

// Enhanced accordion functionality with keyboard support
function enhanceAccordionAccessibility() {
    const accordionHeaders = document.querySelectorAll('.pipeline__stage-header');
    
    accordionHeaders.forEach(header => {
        // Add ARIA attributes
        header.setAttribute('role', 'button');
        header.setAttribute('aria-expanded', 'false');
        header.setAttribute('tabindex', '0');
        
        // Add keyboard support
        header.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleAccordion(this);
            }
        });
    });
}

// Add parallax effect to hero section
function initParallaxEffect() {
    const hero = document.querySelector('.hero');
    const heroImg = document.querySelector('.hero__img');
    
    if (hero && heroImg) {
        window.addEventListener('scroll', debounce(() => {
            const scrollTop = window.pageYOffset;
            const rate = scrollTop * -0.1;
            
            if (scrollTop <= hero.offsetHeight) {
                heroImg.style.transform = `translateY(${rate}px)`;
            }
        }, 10));
    }
}

// Add loading states for images
function initImageLoading() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.classList.add('loaded');
        });
        
        // Add loading state
        if (!img.complete) {
            img.classList.add('loading');
        } else {
            img.classList.add('loaded');
        }
    });
}

// Debounce function for performance optimization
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

// Utility function to check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Add CSS for scroll progress and image loading states
const additionalStyles = `
.scroll-progress {
    position: fixed;
    top: 70px;
    left: 0;
    width: 100%;
    height: 3px;
    background: rgba(var(--color-brown-600-rgb, 94, 82, 64), 0.1);
    z-index: 999;
}

.scroll-progress__bar {
    height: 100%;
    background: var(--color-primary);
    width: 0%;
    transition: width 0.1s ease-out;
}

img.loading {
    opacity: 0;
    transition: opacity 0.3s ease;
}

img.loaded {
    opacity: 1;
}

.nav--scrolled {
    background: rgba(255, 255, 255, 0.98) !important;
    backdrop-filter: blur(20px);
    box-shadow: var(--shadow-sm);
}

@media (prefers-color-scheme: dark) {
    .nav--scrolled {
        background: rgba(31, 33, 33, 0.98) !important;
    }
}

[data-color-scheme="dark"] .nav--scrolled {
    background: rgba(31, 33, 33, 0.98) !important;
}

[data-color-scheme="light"] .nav--scrolled {
    background: rgba(255, 255, 255, 0.98) !important;
}

/* Enhanced animations */
@keyframes slideInLeft {
    from {
        opacity: 0;
        transform: translateX(-30px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes slideInRight {
    from {
        opacity: 0;
        transform: translateX(30px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

.slide-in-left {
    animation: slideInLeft 0.6s ease-out;
}

.slide-in-right {
    animation: slideInRight 0.6s ease-out;
}

/* Accordion improvements */
.pipeline__stage-details {
    overflow: hidden;
    transition: max-height 0.3s ease-out;
    max-height: 0;
}

.pipeline__stage.active .pipeline__stage-details {
    max-height: 300px;
}

.pipeline__stage-icon {
    transition: transform 0.3s ease;
    user-select: none;
    font-weight: bold;
}

/* Responsive navigation improvements */
@media (max-width: 640px) {
    .nav__menu {
        font-size: var(--font-size-sm);
    }
    
    .nav__link {
        padding: var(--space-8) var(--space-4);
    }
    
    .scroll-progress {
        top: 60px;
    }
}
`;

// Inject additional styles
const styleElement = document.createElement('style');
styleElement.textContent = additionalStyles;
document.head.appendChild(styleElement);

// Export functions for global access
window.scrollToSection = scrollToSection;
window.toggleAccordion = toggleAccordion;