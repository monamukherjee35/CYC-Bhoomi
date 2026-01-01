/* ============================================
   CYC with Bhoomikaa - JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initNavigation();
    initScrollHeader();
    initSmoothScroll();
    initScrollReveal();
    initActiveNavLink();
});

/* ============================================
   Navigation Toggle (Mobile)
   ============================================ */
function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navClose = document.getElementById('nav-close');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Open menu
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.add('show');
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Close menu
    if (navClose) {
        navClose.addEventListener('click', function() {
            navMenu.classList.remove('show');
            document.body.style.overflow = '';
        });
    }
    
    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('show');
            document.body.style.overflow = '';
        });
    });
}

/* ============================================
   Scroll Header Effect
   ============================================ */
function initScrollHeader() {
    const header = document.getElementById('header');
    
    function scrollHeader() {
        if (window.scrollY >= 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', scrollHeader);
    scrollHeader(); // Check on page load
}

/* ============================================
   Smooth Scroll
   ============================================ */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ============================================
   Scroll Reveal Animation
   ============================================ */
function initScrollReveal() {
    const revealElements = document.querySelectorAll(
        '.feature-card, .module-card, .course-card, .contact-card, .details-card, .trainer-content'
    );
    
    // Add reveal class to elements
    revealElements.forEach(el => {
        el.classList.add('reveal');
    });
    
    function reveal() {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;
        
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', reveal);
    reveal(); // Check on page load
}

/* ============================================
   Active Navigation Link
   ============================================ */
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function highlightNavLink() {
        const scrollY = window.scrollY;
        const headerHeight = document.getElementById('header').offsetHeight;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - headerHeight - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavLink);
    highlightNavLink(); // Check on page load
}

/* ============================================
   Counter Animation (for stats)
   ============================================ */
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const end = parseInt(target);
    const increment = end / (duration / 16);
    
    function updateCounter() {
        start += increment;
        
        if (start < end) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

// Initialize counter animation when stats come into view
function initCounterAnimation() {
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimated = false;
    
    function checkStats() {
        if (hasAnimated) return;
        
        const heroStats = document.querySelector('.hero-stats');
        if (!heroStats) return;
        
        const rect = heroStats.getBoundingClientRect();
        
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            hasAnimated = true;
            
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const numberMatch = text.match(/\d+/);
                
                if (numberMatch) {
                    const suffix = text.replace(/\d+/, '');
                    const target = numberMatch[0];
                    
                    stat.textContent = '0' + suffix;
                    
                    animateCounter(stat, target, 2000);
                    
                    // Add suffix back after animation
                    setTimeout(() => {
                        stat.textContent = target + suffix;
                    }, 2100);
                }
            });
        }
    }
    
    window.addEventListener('scroll', checkStats);
    checkStats();
}

// Initialize counter on page load
document.addEventListener('DOMContentLoaded', initCounterAnimation);
