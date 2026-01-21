// Country Charm VA Website - Professional Implementation
// Built by Expert Web Designer with 15+ Years Experience

class MandiBAWebsite {
    constructor() {
        this.init();
    }

    init() {
        // DOM Ready
        document.addEventListener('DOMContentLoaded', () => {
            this.setupNavigation();
            this.setupTabs();
            this.setupForms();
            this.setupAnimations();
            this.setupTrustSignals();
            this.consoleWelcome();
        });

        // Load Event
        window.addEventListener('load', () => {
            this.preloadImages();
            this.setupPerformance();
        });
    }

    setupNavigation() {
        // Mobile Menu Toggle
        const menuToggle = document.querySelector('.menu-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                menuToggle.classList.toggle('active');
                navMenu?.classList.toggle('active');
                document.body.style.overflow = navMenu?.classList.contains('active') ? 'hidden' : '';
            });
        }

        // Close menu on click outside
        document.addEventListener('click', (e) => {
            if (!navMenu?.contains(e.target) && !menuToggle?.contains(e.target) && navMenu?.classList.contains('active')) {
                menuToggle?.classList.remove('active');
                navMenu?.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href');
                if (targetId === '#') return;

                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerHeight = document.querySelector('.navbar')?.offsetHeight || 80;
                    const targetPosition = targetElement.offsetTop - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Close mobile menu if open
                    if (navMenu?.classList.contains('active')) {
                        menuToggle?.classList.remove('active');
                        navMenu?.classList.remove('active');
                        document.body.style.overflow = '';
                    }
                }
            });
        });

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
                navbar.style.backgroundColor = 'rgba(255, 252, 248, 0.98)';
            } else {
                navbar.style.boxShadow = 'none';
                navbar.style.backgroundColor = 'rgba(255, 252, 248, 0.98)';
            }
        });
    }

    setupTabs() {
        const tabButtons = document.querySelectorAll('.tab-button');
        const tabPanes = document.querySelectorAll('.tab-pane');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabId = button.getAttribute('data-tab');
                
                // Update active button
                tabButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // Show active pane
                tabPanes.forEach(pane => {
                    pane.classList.remove('active');
                    if (pane.id === tabId) {
                        pane.classList.add('active');
                    }
                });
            });
        });
    }

    setupForms() {
        const contactForm = document.getElementById('contactForm');
        
        if (contactForm) {
            contactForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                
                // Get form data
                const formData = new FormData(contactForm);
                const data = Object.fromEntries(formData);
                
                // Validation
                if (!this.validateForm(data)) {
                    this.showFormMessage('Please fill in all required fields.', 'error');
                    return;
                }
                
                // Show loading state
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                submitBtn.disabled = true;
                
                try {
                    // Simulate API call (replace with actual endpoint)
                    await this.simulateAPICall(data);
                    
                    // Success message
                    this.showFormMessage('Message sent successfully! I\'ll respond within 24 hours.', 'success');
                    contactForm.reset();
                    
                    // Reset button
                    setTimeout(() => {
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                    }, 3000);
                    
                } catch (error) {
                    this.showFormMessage('Something went wrong. Please try again or email me directly.', 'error');
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }
            });
        }
    }

    validateForm(data) {
        return data.name && data.email && data.package && data.message;
    }

    async simulateAPICall(data) {
        // In production, replace with actual API call
        return new Promise(resolve => {
            setTimeout(() => {
                console.log('Form submitted:', data);
                
                // You would typically send to your backend:
                // fetch('/api/contact', {
                //     method: 'POST',
                //     headers: { 'Content-Type': 'application/json' },
                //     body: JSON.stringify(data)
                // });
                
                resolve();
            }, 1500);
        });
    }

    showFormMessage(message, type) {
        // Remove existing messages
        const existingMsg = document.querySelector('.form-message');
        if (existingMsg) existingMsg.remove();
        
        // Create message element
        const msgEl = document.createElement('div');
        msgEl.className = `form-message form-message-${type}`;
        msgEl.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        // Add styles
        msgEl.style.cssText = `
            padding: 15px 20px;
            border-radius: var(--radius);
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            gap: 10px;
            background-color: ${type === 'success' ? 'rgba(138, 154, 91, 0.1)' : 'rgba(193, 122, 116, 0.1)'};
            color: ${type === 'success' ? 'var(--success)' : 'var(--accent)'};
            font-weight: 500;
        `;
        
        // Insert into form
        const form = document.getElementById('contactForm');
        form?.insertBefore(msgEl, form.firstChild);
        
        // Auto-remove after 5 seconds
        if (type === 'success') {
            setTimeout(() => msgEl.remove(), 5000);
        }
    }

    setupAnimations() {
        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    
                    // Animate counters
                    if (entry.target.classList.contains('package-card')) {
                        this.animatePackageCard(entry.target);
                    }
                }
            });
        }, observerOptions);

        // Observe elements
        document.querySelectorAll('.service-card, .package-card, .value, .addon').forEach(el => {
            observer.observe(el);
        });

        // Set current year in footer
        document.getElementById('currentYear')?.textContent = new Date().getFullYear();
    }

    animatePackageCard(card) {
        card.style.transform = 'translateY(0)';
        card.style.opacity = '1';
    }

    setupTrustSignals() {
        // Add micro-interactions to trust elements
        document.querySelectorAll('.trust-item').forEach(item => {
            item.addEventListener('mouseenter', () => {
                item.style.transform = 'translateY(-2px)';
            });
            
            item.addEventListener('mouseleave', () => {
                item.style.transform = 'translateY(0)';
            });
        });
    }

    preloadImages() {
        // Preload critical images
        const images = [];
        images.forEach(src => {
            const img = new Image();
            img.src = src;
        });
    }

    setupPerformance() {
        // Lazy load non-critical images
        if ('loading' in HTMLImageElement.prototype) {
            const images = document.querySelectorAll('img[loading="lazy"]');
            images.forEach(img => {
                img.src = img.dataset.src;
            });
        }
    }

    consoleWelcome() {
        // Professional developer console message
        console.log('%c✨ Mandi B. Virtual Assistant Website ✨', 'color: #8A6E63; font-size: 18px; font-weight: bold;');
        console.log('%cBuilt with professional expertise and attention to detail.', 'color: #6B635A; font-size: 14px;');
        console.log('%c— A premium website solution by expert web designer —', 'color: #D4B59E; font-size: 12px; font-style: italic;');
        
        // Performance metrics
        const loadTime = window.performance.timing.domContentLoadedEventEnd - window.performance.timing.navigationStart;
        console.log(`%cPage loaded in ${loadTime}ms`, 'color: #8A9A5B;');
    }
}

// Initialize the website
new MandiBAWebsite();

// Additional interactive features
document.addEventListener('DOMContentLoaded', () => {
    // Package card hover effects
    const packageCards = document.querySelectorAll('.package-card');
    packageCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            if (!card.classList.contains('featured')) {
                card.style.transform = 'translateY(-10px)';
            } else {
                card.style.transform = 'scale(1.05) translateY(-10px)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (!card.classList.contains('featured')) {
                card.style.transform = 'translateY(0)';
            } else {
                card.style.transform = 'scale(1.05)';
            }
        });
    });

    // Form input focus effects
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea, .form-group select');
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.style.transform = 'translateY(-2px)';
        });
        
        input.addEventListener('blur', () => {
            input.parentElement.style.transform = 'translateY(0)';
        });
    });

    // Social media link setup
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            // In production, these would link to actual social media profiles
            alert('Social media links would connect to your actual profiles. Replace href attributes with your social media URLs.');
        });
    });

    // Add subtle scroll animations
    const fadeInElements = document.querySelectorAll('.fade-in');
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
            }
        });
    }, { threshold: 0.1 });

    fadeInElements.forEach(el => fadeObserver.observe(el));
});

// Performance optimization
window.addEventListener('load', () => {
    // Remove loading class
    document.body.classList.remove('loading');
    
    // Initialize any third-party scripts here
    // Example: Google Analytics, chat widgets, etc.
    
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReducedMotion.matches) {
        document.documentElement.style.scrollBehavior = 'auto';
    }
});