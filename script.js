// Brutalist Landing Page - Interactive Elements

document.addEventListener('DOMContentLoaded', () => {
    // Button click handlers
    const primaryCta = document.getElementById('primaryCta');
    const secondaryCta = document.getElementById('secondaryCta');
    
    primaryCta.addEventListener('click', () => {
        console.log('Primary CTA clicked');
        // Add your navigation or action here
        alert('Начнём создавать что-то невероятное! 🚀');
    });
    
    secondaryCta.addEventListener('click', () => {
        console.log('Secondary CTA clicked');
        // Add your navigation or action here
        alert('Портфолио скоро откроется! 👀');
    });
    
    // Grid items interactive effects
    const gridItems = document.querySelectorAll('.grid-item');
    
    gridItems.forEach((item, index) => {
        item.addEventListener('mouseenter', () => {
            item.style.zIndex = '10';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.zIndex = '1';
        });
        
        // Random rotation on click
        item.addEventListener('click', () => {
            const randomRotation = Math.random() * 10 - 5;
            item.style.transform = `scale(1.05) rotate(${randomRotation}deg)`;
            
            setTimeout(() => {
                item.style.transform = '';
            }, 300);
        });
    });
    
    // Parallax effect for hero visual
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const visualOverlay = document.querySelector('.visual-overlay');
                
                if (visualOverlay) {
                    visualOverlay.style.transform = `translate(-50%, -50%) translateY(${scrolled * 0.3}px)`;
                }
                
                ticking = false;
            });
            
            ticking = true;
        }
    });
    
    // Add glitch effect to title on hover
    const titleLines = document.querySelectorAll('.title-line');
    
    titleLines.forEach(line => {
        line.addEventListener('mouseenter', function() {
            this.style.animation = 'glitch 0.3s ease';
        });
        
        line.addEventListener('animationend', function() {
            this.style.animation = '';
        });
    });
    
    // Random color change for stats on hover
    const statNumbers = document.querySelectorAll('.stat-number');
    const colors = ['#FF0000', '#0000FF', '#000000'];
    
    statNumbers.forEach(stat => {
        stat.addEventListener('mouseenter', function() {
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            this.style.color = randomColor;
            this.style.transition = 'color 0.3s ease';
        });
        
        stat.addEventListener('mouseleave', function() {
            this.style.color = '';
        });
    });
    
    // Console message
    console.log('%c BRUTAL*STUDIO ', 'background: #000; color: #FFFF00; font-size: 20px; font-weight: bold; padding: 10px;');
    console.log('%c Экспериментальный дизайн для смелых проектов ', 'background: #FF0000; color: #FFF; font-size: 14px; padding: 5px;');
    
    // ===== NEW SECTIONS INTERACTIONS =====
    
    // Portfolio items hover effect
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach(item => {
        item.addEventListener('click', function() {
            const projectTitle = this.querySelector('.portfolio-project-title').textContent;
            console.log(`Clicked on project: ${projectTitle}`);
            alert(`Открываем проект: ${projectTitle} 🎨`);
        });
    });
    
    // Service cards interactive rotation
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const randomRotation = Math.random() * 4 - 2;
            this.style.transform = `translate(-6px, -6px) rotate(${randomRotation}deg)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Manifesto visual boxes animation
    const visualBoxes = document.querySelectorAll('.visual-box');
    visualBoxes.forEach((box, index) => {
        box.addEventListener('click', function() {
            this.style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
    });
    
    // Team member cards interaction
    const teamMembers = document.querySelectorAll('.team-member');
    teamMembers.forEach(member => {
        member.addEventListener('click', function() {
            const memberName = this.querySelector('.member-name').textContent;
            const memberRole = this.querySelector('.member-role').textContent;
            alert(`${memberName}\n${memberRole}\n\n"Креатив без границ!" 💫`);
        });
    });
    
    // Contact form submission with enhanced animations
    const contactForm = document.querySelector('.brutal-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Animate submit button
            const submitBtn = this.querySelector('.form-submit');
            const submitBg = submitBtn.querySelector('.submit-bg');
            
            submitBtn.style.transform = 'translate(0, 0)';
            submitBtn.style.boxShadow = '2px 2px 0 var(--color-yellow)';
            
            // Trigger background animation
            submitBg.style.left = '0';
            
            setTimeout(() => {
                alert('✨ Спасибо за заявку!\n\nМы свяжемся с вами в течение 48 часов.\n\nНаша команда уже начинает работу! 🚀');
                this.reset();
                submitBtn.style.transform = '';
                submitBtn.style.boxShadow = '';
                submitBg.style.left = '-100%';
            }, 300);
        });
        
        // Add input focus animations
        const formInputs = contactForm.querySelectorAll('.form-input, .form-textarea');
        formInputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.classList.remove('focused');
            });
        });
    }
    
    // Decorative grid boxes interaction
    const gridBoxes = document.querySelectorAll('.grid-box');
    gridBoxes.forEach((box, index) => {
        box.addEventListener('click', function() {
            this.style.transform = 'rotate(45deg) scale(1.2)';
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
        });
    });
    
    // Portfolio button
    const portfolioButton = document.querySelector('.portfolio-button');
    if (portfolioButton) {
        portfolioButton.addEventListener('click', function() {
            alert('Полное портфолио скоро откроется! 📂');
        });
    }
    
    // Navigation links - smooth scroll is handled by CSS
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Add active state animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // Parallax effect for section numbers
    const sectionNumbers = document.querySelectorAll('.section-number, .manifesto-number, .contact-number');
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                
                sectionNumbers.forEach(number => {
                    const rect = number.getBoundingClientRect();
                    const elementTop = rect.top + scrolled;
                    const elementBottom = elementTop + rect.height;
                    
                    if (scrolled + window.innerHeight > elementTop && scrolled < elementBottom) {
                        const relativeScroll = (scrolled - elementTop) * 0.1;
                        number.style.transform = `translateY(${relativeScroll}px)`;
                    }
                });
                
                ticking = false;
            });
            
            ticking = true;
        }
    });
    
    // Add intersection observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all sections
    const sections = document.querySelectorAll('.services, .portfolio, .manifesto, .team, .contact');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });
});

// Add pulse animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes glitch {
        0% { transform: translate(0); }
        20% { transform: translate(-2px, 2px); }
        40% { transform: translate(-2px, -2px); }
        60% { transform: translate(2px, 2px); }
        80% { transform: translate(2px, -2px); }
        100% { transform: translate(0); }
    }
    
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
`;
document.head.appendChild(style);
