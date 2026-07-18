/**
 * Abdirahman Mohamed Warsame — Personal Portfolio Javascript
 * Contains layout interaction logic: Typing simulator, project filters, mobile navigations, contact handlers.
 */

document.addEventListener('DOMContentLoaded', () => {
    // ────────────── Theme Toggler ──────────────
    const themeBtn = document.getElementById('theme-toggle');
    const themeIcon = themeBtn.querySelector('i');
    
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && !systemPrefersDark)) {
        document.documentElement.classList.add('light-mode');
        themeIcon.className = 'fas fa-moon';
        themeBtn.setAttribute('aria-label', 'Switch to dark mode');
    } else {
        document.documentElement.classList.remove('light-mode');
        themeIcon.className = 'fas fa-sun';
        themeBtn.setAttribute('aria-label', 'Switch to light mode');
    }

    themeBtn.addEventListener('click', () => {
        document.documentElement.classList.toggle('light-mode');
        const isLight = document.documentElement.classList.contains('light-mode');
        if (isLight) {
            themeIcon.className = 'fas fa-moon';
            themeBtn.setAttribute('aria-label', 'Switch to dark mode');
            localStorage.setItem('theme', 'light');
        } else {
            themeIcon.className = 'fas fa-sun';
            themeBtn.setAttribute('aria-label', 'Switch to light mode');
            localStorage.setItem('theme', 'dark');
        }
    });

    // ────────────── Mobile Menu Toggle ──────────────
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const navLinksContainer = document.getElementById('nav-links');
    const header = document.querySelector('.header');

    menuToggle.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        menuToggle.classList.toggle('open');
        const isOpen = menuToggle.classList.contains('open');
        menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close menu when clicking nav link
    const navLinks = document.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
            menuToggle.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // ────────────── Sticky & Blur Header ──────────────
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }
    });

    // ────────────── Active Nav Indicator ──────────────
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNav() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            const targetLink = document.querySelector(`.nav__link[href*=${sectionId}]`);
            
            if (targetLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    targetLink.classList.add('nav__link--active');
                } else {
                    targetLink.classList.remove('nav__link--active');
                }
            }
        });
    }
    
    window.addEventListener('scroll', highlightNav);

    // ────────────── Typing Effect on Hero ──────────────
    const typewriterElement = document.getElementById('typewriter');
    const roles = [
        'Software & Web Developer',
        'AI Model Trainer',
        'Dataset Analytics Specialist',
        'SIMAD CS Graduate'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function handleTyping() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // speed up deleting
        } else {
            typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // default typing speed
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 1500; // pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // pause before starting next word
        }

        setTimeout(handleTyping, typingSpeed);
    }

    if (typewriterElement) {
        setTimeout(handleTyping, 1000);
    }

    // ────────────── Projects Filter ──────────────
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active classes from buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const categoriesStr = card.getAttribute('data-categories') || '';
                const categories = categoriesStr.split(' ');
                
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    card.style.display = 'block';
                    // Trigger reflow & fade in
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    // Delay display none until animation completes
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ────────────── Contact Form Submission ──────────────
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect Form Values
            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const subject = document.getElementById('contact-subject').value.trim();
            const message = document.getElementById('contact-message').value.trim();

            if (!name || !email || !subject || !message) {
                showFeedback('Please fill out all fields correctly.', 'error');
                return;
            }

            // Mock success feedback
            showFeedback('Sending message...', 'info');

            setTimeout(() => {
                showFeedback(`Thank you, ${name}! Your message received. Abdirahman will contact you soon.`, 'success');
                contactForm.reset();
            }, 1200);
        });
    }

    function showFeedback(message, type) {
        if (!formFeedback) return;
        formFeedback.textContent = message;
        formFeedback.className = 'form-feedback'; // reset classes
        
        if (type === 'success') {
            formFeedback.classList.add('success');
        } else if (type === 'error') {
            formFeedback.classList.add('error');
        } else if (type === 'info') {
            formFeedback.classList.add('info');
        }
        
        formFeedback.style.display = 'block';
        
        if (type !== 'info') {
            // Auto hide after 5 seconds
            setTimeout(() => {
                formFeedback.style.opacity = '0';
                setTimeout(() => {
                    formFeedback.style.display = 'none';
                    formFeedback.style.opacity = '1';
                }, 500);
            }, 5000);
        }
    }

    // ────────────── Show Back to Top Button ──────────────
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ────────────── Scroll Reveal Animations ──────────────
    // Using IntersectionObserver
    const revealElements = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));
});
