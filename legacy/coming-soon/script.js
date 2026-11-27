// Particle Animation
class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particles');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.time = 0;
        this.init();
        this.animate();
        this.handleResize();
    }

    init() {
        this.resizeCanvas();
        this.createParticles();
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        const particleCount = Math.min(150, Math.floor((this.canvas.width * this.canvas.height) / 8000));
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.8,
                vy: (Math.random() - 0.5) * 0.8,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2,
                originalOpacity: Math.random() * 0.5 + 0.2,
                pulseSpeed: Math.random() * 0.02 + 0.01
            });
        }
    }

    animate() {
        this.time += 0.01;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Add subtle pulsing effect
            particle.opacity = particle.originalOpacity + Math.sin(this.time + particle.x * 0.01) * 0.2;
            
            if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;
            
            this.ctx.save();
            this.ctx.globalAlpha = particle.opacity;
            
            // Create gradient for particles
            const gradient = this.ctx.createRadialGradient(
                particle.x, particle.y, 0,
                particle.x, particle.y, particle.size * 2
            );
            gradient.addColorStop(0, '#ef4423');
            gradient.addColorStop(1, 'rgba(239, 68, 35, 0)');
            
            this.ctx.fillStyle = gradient;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        });
        
        this.drawConnections();
        requestAnimationFrame(() => this.animate());
    }

    drawConnections() {
        this.particles.forEach((particle, i) => {
            this.particles.slice(i + 1).forEach(otherParticle => {
                const dx = particle.x - otherParticle.x;
                const dy = particle.y - otherParticle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 120) {
                    this.ctx.save();
                    this.ctx.globalAlpha = (120 - distance) / 120 * 0.15;
                    
                    // Create gradient for connections
                    const gradient = this.ctx.createLinearGradient(
                        particle.x, particle.y,
                        otherParticle.x, otherParticle.y
                    );
                    gradient.addColorStop(0, '#ef4423');
                    gradient.addColorStop(1, 'rgba(239, 68, 35, 0.3)');
                    
                    this.ctx.strokeStyle = gradient;
                    this.ctx.lineWidth = 1;
                    this.ctx.beginPath();
                    this.ctx.moveTo(particle.x, particle.y);
                    this.ctx.lineTo(otherParticle.x, otherParticle.y);
                    this.ctx.stroke();
                    this.ctx.restore();
                }
            });
        });
    }

    handleResize() {
        window.addEventListener('resize', () => {
            this.resizeCanvas();
            this.particles = [];
            this.createParticles();
        });
    }
}

// Form Validation and Submission
class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.elements = {
            name: document.getElementById('name'),
            email: document.getElementById('email'),
            message: document.getElementById('message'),
            nameError: document.getElementById('nameError'),
            emailError: document.getElementById('emailError'),
            messageError: document.getElementById('messageError'),
            successMessage: document.getElementById('successMessage'),
            errorMessage: document.getElementById('errorMessage'),
            submitButton: this.form.querySelector('.submit-button')
        };
        this.init();
    }

    init() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Real-time validation
        this.elements.name.addEventListener('blur', () => this.validateName());
        this.elements.email.addEventListener('blur', () => this.validateEmail());
        this.elements.message.addEventListener('blur', () => this.validateMessage());
    }

    validateName() {
        const name = this.elements.name.value.trim();
        const nameError = this.elements.nameError;
        
        if (name.length < 2) {
            nameError.textContent = 'Name must be at least 2 characters long';
            nameError.classList.add('show');
            return false;
        }
        
        nameError.classList.remove('show');
        return true;
    }

    validateEmail() {
        const email = this.elements.email.value.trim();
        const emailError = this.elements.emailError;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(email)) {
            emailError.textContent = 'Please enter a valid email address';
            emailError.classList.add('show');
            return false;
        }
        
        emailError.classList.remove('show');
        return true;
    }

    validateMessage() {
        const message = this.elements.message.value.trim();
        const messageError = this.elements.messageError;
        
        if (message.length < 10) {
            messageError.textContent = 'Message must be at least 10 characters long';
            messageError.classList.add('show');
            return false;
        }
        
        messageError.classList.remove('show');
        return true;
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        // Validate all fields
        const isNameValid = this.validateName();
        const isEmailValid = this.validateEmail();
        const isMessageValid = this.validateMessage();
        
        if (!isNameValid || !isEmailValid || !isMessageValid) {
            return;
        }

        // Show loading state
        this.elements.submitButton.classList.add('loading');
        this.elements.submitButton.disabled = true;
        
        // Hide previous messages
        this.elements.successMessage.classList.remove('show');
        this.elements.errorMessage.classList.remove('show');

        try {
            const formData = new FormData(this.form);
            
            const response = await fetch('contact.php', {
                method: 'POST',
                body: formData
            });
            
            const result = await response.json();
            
            if (result.success) {
                this.elements.successMessage.classList.add('show');
                this.form.reset();
                
                // Auto-hide success message after 5 seconds
                setTimeout(() => {
                    this.elements.successMessage.classList.remove('show');
                }, 5000);
            } else {
                this.elements.errorMessage.classList.add('show');
            }
        } catch (error) {
            console.error('Error:', error);
            this.elements.errorMessage.classList.add('show');
        } finally {
            // Remove loading state
            this.elements.submitButton.classList.remove('loading');
            this.elements.submitButton.disabled = false;
        }
    }
}

// Scroll Animations
class ScrollAnimations {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        this.init();
    }

    init() {
        this.createObserver();
        this.observeElements();
    }

    createObserver() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, this.observerOptions);
    }

    observeElements() {
        const elements = document.querySelectorAll('.service-card, .contact-form, .footer');
        elements.forEach(element => {
            this.observer.observe(element);
        });
    }
}

// Logo Animation
class LogoAnimation {
    constructor() {
        this.logo = document.getElementById('logo');
        this.init();
    }

    init() {
        // Add click animation
        this.logo.addEventListener('click', () => {
            this.logo.style.transform = 'scale(1.2) rotate(10deg)';
            setTimeout(() => {
                this.logo.style.transform = 'scale(1) rotate(0deg)';
            }, 200);
        });

        // Add mouse effects
        this.logo.addEventListener('mouseenter', () => {
            this.logo.style.transform = 'scale(1.1) rotate(5deg)';
        });

        this.logo.addEventListener('mouseleave', () => {
            this.logo.style.transform = 'scale(1) rotate(0deg)';
        });
    }
}

// Smooth Scrolling for Navigation
function smoothScrollTo(targetId) {
    const target = document.getElementById(targetId);
    if (target) {
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Initialize Everything
document.addEventListener('DOMContentLoaded', () => {
    // Initialize particle system
    new ParticleSystem();
    
    // Initialize contact form
    new ContactForm();
    
    // Initialize scroll animations
    new ScrollAnimations();
    
    // Initialize logo animation
    new LogoAnimation();
    
    // Add page loaded class for animations
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Handle window resize for mobile optimization
window.addEventListener('resize', throttle(() => {
    // Adjust mobile viewport height
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}, 250));

// Initial viewport height setup
const vh = window.innerHeight * 0.01;
document.documentElement.style.setProperty('--vh', `${vh}px`);