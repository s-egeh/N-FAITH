/*
 * N-FAITH GROUP - Main JavaScript
 *
 * TABLE OF CONTENTS
 * 1.  Main DOMContentLoaded Initializer
 * 2.  Theme (Dark Mode)
 * 3.  Active Navigation Link
 * 4.  Mobile Menu
 * 5.  Sticky Header
 * 6.  Slider Class (for Hero & Testimonials)
 * 7.  Project Scroller (Marquee)
 * 8.  Team Modals (Pop-ups)
 * 9.  Form Handlers (Newsletter & Contact)
 * 10. Footer Year
 * 11. Favicon Fallback
 */

// * 1. Main DOMContentLoaded Initializer
// -----------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.site-header');
    if (header) {
        const headerHeight = header.offsetHeight;
        document.body.style.paddingTop = `${headerHeight}px`;
    }

    initTheme();
    initActiveNav();
    initMobileMenu();
    initStickyHeader();
    initSliders();
    initProjectScroller();
    initTeamModals();
    initForms();
    initFooterYear();
    initFaviconFallback();
});


// * 2. Theme (Dark Mode)
// -----------------------------------------------
function initTheme() {
    const themeToggle = document.getElementById('dark-mode-toggle');
    const htmlEl = document.documentElement;

    // Set initial theme from localStorage or system preference
    const savedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    htmlEl.setAttribute('data-theme', savedTheme);

    themeToggle?.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        htmlEl.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}


// * 3. Active Navigation Link
// -----------------------------------------------
function initActiveNav() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href').split('/').pop();
        
        // Remove active class from all
        link.classList.remove('active');

        // Add active class if it matches
        if (currentPage === linkPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
}


// * 4. Mobile Menu
// -----------------------------------------------
function initMobileMenu() {
    const menuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const openIcon = document.getElementById('menu-open-icon');
    const closeIcon = document.getElementById('menu-close-icon');

    menuButton?.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        mobileMenu.classList.toggle('hidden');
        openIcon.classList.toggle('hidden', isOpen);
        closeIcon.classList.toggle('hidden', !isOpen);
        document.body.classList.toggle('menu-open', isOpen);
    });
}


// * 5. Sticky Header
// -----------------------------------------------
function initStickyHeader() {
    const header = document.getElementById('main-header');
    if (!header) return;

    const scrollObserver = new IntersectionObserver(
        ([entry]) => {
            header.classList.toggle('scrolled', !entry.isIntersecting);
        },
        { rootMargin: "100px 0px 0px 0px" } // Triggers 100px *after* header is out of view
    );
    // Use a dummy element right after the header to observe
    const dummyObserver = document.createElement('div');
    header.parentNode.insertBefore(dummyObserver, header.nextSibling);
    scrollObserver.observe(dummyObserver);
}


// * 6. Slider Class (for Hero & Testimonials)
// -----------------------------------------------
class Slider {
    constructor(sliderId, config) {
        this.slider = document.getElementById(sliderId);
        if (!this.slider) return;

        // Get elements based on config
        this.textTrack = this.slider.querySelector(config.textTrackSelector);
        this.imageTrack = config.imageTrackSelector ? this.slider.querySelector(config.imageTrackSelector) : null;
        this.dotsNav = config.dotsSelector ? this.slider.querySelector(config.dotsSelector) : null;
        this.nextBtn = this.slider.querySelector(config.nextSelector);
        this.prevBtn = this.slider.querySelector(config.prevSelector);

        this.textSlides = Array.from(this.textTrack.children);
        this.imageSlides = this.imageTrack ? Array.from(this.imageTrack.children) : null;
        this.dots = this.dotsNav ? Array.from(this.dotsNav.children) : null;

        this.currentSlide = 0;
        this.slideCount = this.textSlides.length;
        this.autoplay = config.autoplay;
        this.duration = config.duration;
        this.interval = null;
        this.isAnimating = false; // To prevent spam-clicking

        // Bind methods
        this.next = this.next.bind(this);
        this.prev = this.prev.bind(this);
        this.goTo = this.goTo.bind(this);
        this.startAutoplay = this.startAutoplay.bind(this);
        this.pauseAutoplay = this.pauseAutoplay.bind(this);

        this.init();
    }

    init() {
        // Set initial active slide
        this.textSlides[0]?.classList.add('active');
        this.imageSlides?.[0].classList.add('active');
        this.dots?.[0].classList.add('active');
        
        // Add event listeners
        this.nextBtn?.addEventListener('click', this.next);
        this.prevBtn?.addEventListener('click', this.prev);

        this.dots?.forEach((dot, index) => {
            // Check for a data-slide attribute, otherwise use index
            const slideIndex = dot.dataset.slide ? parseInt(dot.dataset.slide) : index;
            dot.addEventListener('click', () => this.goTo(slideIndex));
        });

        if (this.autoplay) {
            this.slider.addEventListener('mouseenter', this.pauseAutoplay);
            this.slider.addEventListener('mouseleave', this.startAutoplay);
            this.startAutoplay();
        }
    }

    goTo(slideIndex) {
        if (this.isAnimating || slideIndex === this.currentSlide) return; 
        this.isAnimating = true;

        const oldSlide = this.currentSlide;
        const oldTextSlide = this.textSlides[oldSlide];
        const oldImageSlide = this.imageSlides?.[oldSlide];
        
        this.currentSlide = (slideIndex + this.slideCount) % this.slideCount;
        
        const newTextSlide = this.textSlides[this.currentSlide];
        const newImageSlide = this.imageSlides?.[this.currentSlide];

        // --- Animation Logic ---

        // 1. Reset new slide animations (for typing)
        const newTextHeading = newTextSlide.querySelector('h1, h2');
        const newTextPara = newTextSlide.querySelector('p');
        if (newTextHeading) {
            newTextHeading.style.animation = 'none';
            newTextHeading.offsetHeight; /* Trigger reflow */
        }
        if (newTextPara) {
            newTextPara.style.animation = 'none';
            newTextPara.offsetHeight; /* Trigger reflow */
        }

        // 2. Add 'active' to new slide (to stack it on top)
        newTextSlide.classList.add('active');
        newImageSlide?.classList.add('active');
        this.dots?.[this.currentSlide].classList.add('active');

        // 3. Remove 'active' from old slide (it's now underneath)
        oldTextSlide.classList.remove('active');
        oldImageSlide?.classList.remove('active');
        this.dots?.[oldSlide].classList.remove('active');
        
        // 4. Reset typing animation on new slide
        if (newTextHeading) {
            newTextHeading.style.animation = '';
        }
        if (newTextPara) {
            newTextPara.style.animation = '';
        }
        
        // 5. Allow new animations after a short delay
        setTimeout(() => {
            this.isAnimating = false;
        }, 800); // 800ms (same as image slide transition)

        // Reset autoplay timer if manually changed
        if (this.autoplay) {
            this.pauseAutoplay();
            this.startAutoplay();
        }
    }

    next() {
        this.goTo(this.currentSlide + 1);
    }

    prev() {
        this.goTo(this.currentSlide - 1);
    }

    startAutoplay() {
        if (this.autoplay && !this.interval) {
            this.interval = setInterval(this.next, this.duration);
        }
    }

    pauseAutoplay() {
        clearInterval(this.interval);
        this.interval = null;
    }
}

function initSliders() {
    // Init Hero Slider
    new Slider('hero-slider', {
        textTrackSelector: '.hero-text-track',
        imageTrackSelector: '.hero-image-track',
        dotsSelector: '.hero-dots',
        nextSelector: '.hero-next',
        prevSelector: '.hero-prev',
        autoplay: true,
        duration: 6000
    });

    // Init Testimonial Slider
    new Slider('testimonial-slider', {
        textTrackSelector: '.testimonial-track',
        imageTrackSelector: null, // No image track
        dotsSelector: null, // No dots
        nextSelector: '.testimonial-next',
        prevSelector: '.testimonial-prev',
        autoplay: true,
        duration: 6000
    });

    // Init Logistics Service Tabs
    new Slider('logistics-service-tabs', {
        textTrackSelector: '.service-tabs-content',
        imageTrackSelector: null, // No image track
        dotsSelector: '.service-tabs-nav', // Use tabs as dots
        nextSelector: null, // No next button
        prevSelector: null, // No prev button
        autoplay: false, // Do not autoplay
        duration: 999999
    });
}


// * 7. Project Scroller (Marquee)
// -----------------------------------------------
function initProjectScroller() {
    const scroller = document.querySelector('.projects-scroller-inner');
    if (!scroller) return;

    // Clone items for seamless loop
    const scrollerContent = Array.from(scroller.children);
    scrollerContent.forEach(item => {
        const duplicatedItem = item.cloneNode(true);
        duplicatedItem.setAttribute('aria-hidden', true);
        scroller.appendChild(duplicatedItem);
    });
}


// * 8. Team Modals (Pop-ups)
// -----------------------------------------------
function initTeamModals() {
    const openModalButtons = document.querySelectorAll('[data-executive-target]');
    const body = document.body;

    openModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-executive-target');
            const modal = document.getElementById(targetId);
            const overlay = document.getElementById('modal-overlay');

            if (modal && overlay) {
                modal.classList.add('active');
                overlay.classList.add('active');
                body.classList.add('menu-open'); // Prevents background scrolling
            }
        });
    });

    // Function to close any active modal
    const closeModal = () => {
        const activeModal = document.querySelector('.modal.active');
        const overlay = document.getElementById('modal-overlay');

        if (activeModal && overlay) {
            activeModal.classList.remove('active');
            overlay.classList.remove('active');
            body.classList.remove('menu-open');
        }
    };

    // Add event listener to the main overlay
    const mainOverlay = document.getElementById('modal-overlay');
    mainOverlay?.addEventListener('click', closeModal);

    // Add event listeners to all modal close buttons
    document.querySelectorAll('.modal-close-btn').forEach(closeBtn => {
        closeBtn.addEventListener('click', closeModal);
    });
}


// * 9. Form Handlers (Newsletter & Contact)
// -----------------------------------------------
function initForms() {
    // Newsletter Form
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterStatus = document.getElementById('newsletter-status');

    newsletterForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        if (newsletterStatus) {
            newsletterStatus.textContent = 'Subscribing...';
            newsletterStatus.className = 'text-sm text-gray-400 mt-2 h-4';
            
            // Simulate API call
            setTimeout(() => {
                if (email.includes('@')) {
                    newsletterStatus.textContent = 'Thank you for subscribing!';
                    newsletterStatus.className = 'text-sm mt-2 h-4 text-green-500';
                    newsletterForm.reset();
                } else {
                    newsletterStatus.textContent = 'Please enter a valid email.';
                    newsletterStatus.className = 'text-sm mt-2 h-4 text-red-500';
                }
            }, 1000);
        }
    });

    // Contact Form
    const contactForm = document.getElementById('contact-form');
    const contactStatus = document.getElementById('form-status');

    contactForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        if (contactStatus) {
            contactStatus.textContent = 'Sending...';
            contactStatus.className = 'text-sm mt-4 text-gray-500';
            
            // Simulate API call
            setTimeout(() => {
                contactStatus.textContent = 'Your message has been sent successfully!';
                contactStatus.className = 'text-sm mt-4 text-green-500';
                contactForm.reset();
            }, 1500);
        }
    });
}


// * 10. Footer Year
// -----------------------------------------------
function initFooterYear() {
    const yearSpan = document.getElementById('footer-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
}


// * 11. Favicon Fallback
// -----------------------------------------------
function initFaviconFallback() {
    const favicon = document.getElementById('favicon-png');
    if (!favicon) return;

    const img = new Image();
    img.onerror = () => {
        // Find all link[rel="icon"] and update href
        document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]').forEach(link => {
            link.href = 'https://placehold.co/32x32/1F2A37/FBBF24?text=NF';
        });
    };
    img.src = favicon.href;
}