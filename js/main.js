// ============================================
// MAIN.JS - ASSURE PROJECT CONSULTANTS
// All JavaScript functionality in one file
// ============================================

// ===== DOM CONTENT LOADED =====
document.addEventListener('DOMContentLoaded', function() {
    'use strict';
    
    // Initialize all components
    initAOS();
    initNavbar();
    initBackToTop();
    initCounterAnimation();
    initTestimonials();
    initBlogFilters();
    initPortfolioFilters();
    initReviewForm();
    initClientCarousel();
    initNewsletterForm();
    initSmoothScroll();
    initMobileMenu();
    initStickyNavbar();
    initCTABar();
    initFloatingIcons();
    initRatingSystem();
    initBlogSearch();
    initReviewPagination();
});

// ===== AOS ANIMATION INITIALIZATION =====
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100,
            delay: 0,
            easing: 'ease-in-out',
            mirror: false,
            anchorPlacement: 'top-bottom'
        });
    }
}

// ===== NAVBAR FUNCTIONALITY =====
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const mobileMenuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link, .dropdown-item-custom');
    
    // Sticky navbar on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }
    });
    
    // Mobile menu toggle
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
            
            // Change icon
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (window.innerWidth <= 992) {
                navMenu.classList.remove('active');
                if (mobileMenuToggle) {
                    const icon = mobileMenuToggle.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
            
            // Handle dropdown links
            if (this.classList.contains('dropdown-item-custom')) {
                e.stopPropagation();
            }
        });
    });
    
    // Close mobile menu on outside click
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 992 && navMenu.classList.contains('active')) {
            if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });
    
    // Dropdown for mobile
    const dropdownToggles = document.querySelectorAll('.nav-link.dropdown-toggle');
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            if (window.innerWidth <= 992) {
                e.preventDefault();
                const dropdown = this.nextElementSibling;
                dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
            }
        });
    });
}

// ===== STICKY NAVBAR FUNCTION =====
function initStickyNavbar() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            navbar.classList.remove('scroll-up');
            return;
        }
        
        if (currentScroll > lastScroll && !navbar.classList.contains('scroll-down')) {
            // Scroll Down
            navbar.classList.remove('scroll-up');
            navbar.classList.add('scroll-down');
        } else if (currentScroll < lastScroll && navbar.classList.contains('scroll-down')) {
            // Scroll Up
            navbar.classList.remove('scroll-down');
            navbar.classList.add('scroll-up');
        }
        
        lastScroll = currentScroll;
    });
}

// ===== BACK TO TOP BUTTON =====
function initBackToTop() {
    const backToTopButton = document.getElementById('backToTop');
    
    if (!backToTopButton) return;
    
    // Show/hide button on scroll
    function toggleBackToTop() {
        if (window.scrollY > 300) {
            backToTopButton.classList.add('show');
            backToTopButton.classList.add('pulse');
        } else {
            backToTopButton.classList.remove('show');
            backToTopButton.classList.remove('pulse');
        }
        
        // Update progress indicator if using progress style
        updateProgressIndicator();
    }
    
    // Smooth scroll to top
    function scrollToTop(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        // Add click animation
        backToTopButton.classList.add('pulse');
        setTimeout(() => {
            backToTopButton.classList.remove('pulse');
        }, 1000);
        
        // Track event
        trackEvent('Back to Top', 'Click', 'Button');
    }
    
    // Progress indicator function
    function updateProgressIndicator() {
        const circle = document.querySelector('.back-to-top.progress-style circle');
        if (!circle) return;
        
        const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
        const scrollProgress = (window.scrollY / scrollTotal) * 180; // 180 is circumference
        circle.style.strokeDashoffset = 180 - scrollProgress;
    }
    
    // Add event listeners
    window.addEventListener('scroll', toggleBackToTop);
    backToTopButton.addEventListener('click', scrollToTop);
    
    // Check initial position
    toggleBackToTop();
    
    // Intersection observer for footer
    if ('IntersectionObserver' in window) {
        const footer = document.querySelector('footer');
        if (footer) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        backToTopButton.style.bottom = '100px';
                    } else {
                        backToTopButton.style.bottom = '30px';
                    }
                });
            });
            
            observer.observe(footer);
        }
    }
}

// ===== COUNTER ANIMATION FOR STATS =====
function initCounterAnimation() {
    const statNumbers = document.querySelectorAll('.stat-number, .client-stat-number');
    
    if (statNumbers.length === 0) return;
    
    function animateNumber(element) {
        const target = parseInt(element.innerText);
        let current = 0;
        const increment = target / 50; // Divide into 50 steps
        const duration = 30; // milliseconds per step
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.innerText = target;
                clearInterval(timer);
            } else {
                element.innerText = Math.floor(current);
            }
        }, duration);
    }
    
    // Use Intersection Observer to trigger animation when visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const numbers = entry.target.querySelectorAll('.stat-number, .client-stat-number');
                numbers.forEach(animateNumber);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    // Observe each stats section
    document.querySelectorAll('.stats-section, .client-stats').forEach(section => {
        observer.observe(section);
    });
}

// ===== TESTIMONIALS / REVIEWS SLIDER =====
function initTestimonials() {
    const testimonialSliders = document.querySelectorAll('.testimonials-slider, .review-carousel');
    
    if (testimonialSliders.length === 0) return;
    
    // If using Owl Carousel
    if (typeof $ !== 'undefined' && $.fn.owlCarousel) {
        testimonialSliders.forEach(slider => {
            $(slider).owlCarousel({
                items: 3,
                loop: true,
                margin: 30,
                autoplay: true,
                autoplayTimeout: 5000,
                autoplayHoverPause: true,
                dots: true,
                nav: false,
                responsive: {
                    0: {
                        items: 1
                    },
                    768: {
                        items: 2
                    },
                    992: {
                        items: 3
                    }
                }
            });
        });
    } else {
        // Simple manual slider as fallback
        createManualSlider();
    }
    
    // Manual slider for testimonials
    function createManualSlider() {
        testimonialSliders.forEach(slider => {
            const slides = slider.children;
            const dots = document.createElement('div');
            dots.className = 'testimonial-dots';
            
            for (let i = 0; i < slides.length; i++) {
                const dot = document.createElement('span');
                dot.className = 'testimonial-dot';
                dot.dataset.index = i;
                dot.addEventListener('click', () => showSlide(slider, i));
                dots.appendChild(dot);
                
                // Hide all slides except first
                if (i > 0) {
                    slides[i].style.display = 'none';
                }
            }
            
            slider.parentNode.appendChild(dots);
            
            // Auto rotate
            let currentSlide = 0;
            setInterval(() => {
                currentSlide = (currentSlide + 1) % slides.length;
                showSlide(slider, currentSlide);
            }, 5000);
        });
    }
    
    function showSlide(slider, index) {
        const slides = slider.children;
        const dots = slider.parentNode.querySelectorAll('.testimonial-dot');
        
        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = i === index ? 'block' : 'none';
            if (dots[i]) {
                dots[i].classList.toggle('active', i === index);
            }
        }
    }
}

// ===== BLOG FILTERS AND PAGINATION =====
function initBlogFilters() {
    const blogGrid = document.querySelector('.blog-grid');
    const categoryFilters = document.querySelectorAll('.blog-category-filter');
    const loadMoreBtn = document.querySelector('.blog-load-more');
    
    if (!blogGrid) return;
    
    // Category filtering
    categoryFilters.forEach(filter => {
        filter.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Update active class
            categoryFilters.forEach(f => f.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.dataset.category;
            const posts = blogGrid.children;
            
            if (category === 'all') {
                Array.from(posts).forEach(post => {
                    post.style.display = 'block';
                });
            } else {
                Array.from(posts).forEach(post => {
                    if (post.dataset.category === category) {
                        post.style.display = 'block';
                    } else {
                        post.style.display = 'none';
                    }
                });
            }
        });
    });
    
    // Load more functionality
    if (loadMoreBtn) {
        let currentPage = 1;
        const postsPerPage = 6;
        const totalPosts = blogGrid.children.length;
        
        // Initially hide posts beyond first page
        for (let i = postsPerPage; i < totalPosts; i++) {
            blogGrid.children[i].style.display = 'none';
        }
        
        loadMoreBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const start = currentPage * postsPerPage;
            const end = start + postsPerPage;
            
            for (let i = start; i < end && i < totalPosts; i++) {
                blogGrid.children[i].style.display = 'block';
            }
            
            currentPage++;
            
            // Hide button if no more posts
            if (currentPage * postsPerPage >= totalPosts) {
                this.style.display = 'none';
            }
            
            // Animate new posts
            for (let i = start; i < end && i < totalPosts; i++) {
                blogGrid.children[i].classList.add('fade-in');
            }
        });
    }
}

// ===== PORTFOLIO FILTERS =====
function initPortfolioFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item-wrapper');
    
    if (filterButtons.length === 0 || portfolioItems.length === 0) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter') || this.innerText.toLowerCase();
            
            // Filter items with animation
            portfolioItems.forEach(item => {
                const category = item.dataset.category || 'all';
                
                if (filterValue === 'all' || filterValue === 'all projects' || category === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ===== REVIEW FORM HANDLING =====
function initReviewForm() {
    const reviewForm = document.querySelector('.review-form');
    
    if (!reviewForm) return;
    
    reviewForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (!validateReviewForm(data)) return;
        
        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerText;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
        submitBtn.disabled = true;
        
        // Simulate API call (replace with actual AJAX)
        setTimeout(() => {
            // Show success message
            showNotification('Thank you for your review! It will be published after moderation.', 'success');
            
            // Reset form
            reviewForm.reset();
            
            // Reset rating stars
            const stars = reviewForm.querySelectorAll('.rating-select i');
            stars.forEach(star => {
                star.classList.remove('active');
            });
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Track event
            trackEvent('Review', 'Submit', 'Form');
        }, 1500);
    });
    
    function validateReviewForm(data) {
        if (!data.name || data.name.trim() === '') {
            showNotification('Please enter your name', 'error');
            return false;
        }
        
        if (!data.email || !isValidEmail(data.email)) {
            showNotification('Please enter a valid email address', 'error');
            return false;
        }
        
        if (!data.review || data.review.trim() === '') {
            showNotification('Please enter your review', 'error');
            return false;
        }
        
        return true;
    }
    
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
}

// ===== CLIENT CAROUSEL =====
function initClientCarousel() {
    const clientCarousel = document.querySelector('.client-carousel');
    
    if (!clientCarousel) return;
    
    // If using Owl Carousel
    if (typeof $ !== 'undefined' && $.fn.owlCarousel) {
        $(clientCarousel).owlCarousel({
            items: 6,
            loop: true,
            margin: 30,
            autoplay: true,
            autoplayTimeout: 3000,
            autoplayHoverPause: true,
            dots: false,
            nav: false,
            responsive: {
                0: {
                    items: 2
                },
                480: {
                    items: 3
                },
                768: {
                    items: 4
                },
                992: {
                    items: 6
                }
            }
        });
    }
}

// ===== NEWSLETTER FORM =====
function initNewsletterForm() {
    const newsletterForms = document.querySelectorAll('.newsletter-form, .newsletter-widget form');
    
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Show loading
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                showNotification('Thank you for subscribing to our newsletter!', 'success');
                emailInput.value = '';
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Track event
                trackEvent('Newsletter', 'Subscribe', email);
            }, 1000);
        });
    });
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                const offset = 100; // Offset for fixed header
                const targetPosition = targetElement.offsetTop - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL without jumping
                history.pushState(null, null, targetId);
            }
        });
    });
}

// ===== MOBILE MENU FUNCTION =====
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.getElementById('navMenu');
    
    if (!menuToggle || !navMenu) return;
    
    // Close menu on window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 992) {
            navMenu.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });
    
    // Touch events for mobile
    if ('ontouchstart' in window) {
        menuToggle.addEventListener('touchstart', function(e) {
            e.preventDefault();
            navMenu.classList.toggle('active');
        });
    }
}

// ===== CTA BAR FUNCTIONALITY =====
function initCTABar() {
    const ctaBar = document.getElementById('ctaBar');
    const closeBtn = document.querySelector('.cta-close');
    
    if (!ctaBar) return;
    
    // Close CTA bar
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            ctaBar.style.display = 'none';
            localStorage.setItem('ctaBarClosed', 'true');
            
            // Track event
            trackEvent('CTA Bar', 'Close', 'Click');
        });
    }
    
    // Hide/show on scroll with delay
    let lastScroll = 0;
    let scrollTimeout;
    
    window.addEventListener('scroll', () => {
        if (localStorage.getItem('ctaBarClosed') === 'true') return;
        
        const currentScroll = window.pageYOffset;
        
        clearTimeout(scrollTimeout);
        
        if (currentScroll > lastScroll && currentScroll > 500) {
            ctaBar.classList.add('hide');
        } else if (currentScroll < lastScroll) {
            scrollTimeout = setTimeout(() => {
                ctaBar.classList.remove('hide');
            }, 300);
        }
        
        lastScroll = currentScroll;
    });
    
    // Check if previously closed
    if (localStorage.getItem('ctaBarClosed') === 'true') {
        ctaBar.style.display = 'none';
    }
}

// ===== FLOATING ICONS FUNCTIONALITY =====
function initFloatingIcons() {
    const whatsappFloat = document.querySelector('.whatsapp-float');
    const callFloat = document.querySelector('.call-float');
    
    // Track clicks
    if (whatsappFloat) {
        whatsappFloat.addEventListener('click', function() {
            trackEvent('Floating Icon', 'Click', 'WhatsApp');
        });
    }
    
    if (callFloat) {
        callFloat.addEventListener('click', function() {
            trackEvent('Floating Icon', 'Click', 'Call');
        });
    }
}

// ===== RATING SYSTEM FOR REVIEWS =====
function initRatingSystem() {
    const ratingSelects = document.querySelectorAll('.rating-select');
    
    ratingSelects.forEach(container => {
        const stars = container.querySelectorAll('i');
        let currentRating = 0;
        
        stars.forEach((star, index) => {
            // Hover effect
            star.addEventListener('mouseenter', () => {
                highlightStars(index + 1);
            });
            
            star.addEventListener('mouseleave', () => {
                highlightStars(currentRating);
            });
            
            // Click to set rating
            star.addEventListener('click', () => {
                currentRating = index + 1;
                highlightStars(currentRating);
                container.dataset.rating = currentRating;
                
                // Track rating
                trackEvent('Rating', 'Select', currentRating + ' stars');
            });
        });
        
        function highlightStars(count) {
            stars.forEach((star, i) => {
                if (i < count) {
                    star.classList.add('active');
                    star.classList.remove('far');
                    star.classList.add('fas');
                } else {
                    star.classList.remove('active');
                    star.classList.remove('fas');
                    star.classList.add('far');
                }
            });
        }
    });
}

// ===== BLOG SEARCH =====
function initBlogSearch() {
    const searchForm = document.querySelector('.blog-search-form, .search-widget form');
    
    if (!searchForm) return;
    
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const searchInput = this.querySelector('input[type="search"], input[type="text"]');
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            showNotification('Please enter a search term', 'warning');
            return;
        }
        
        // Show loading
        const submitBtn = this.querySelector('button');
        const originalIcon = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        
        // Simulate search
        setTimeout(() => {
            submitBtn.innerHTML = originalIcon;
            showNotification('Search results for: ' + searchTerm, 'info');
            
            // Track search
            trackEvent('Blog Search', 'Search', searchTerm);
        }, 500);
    });
}

// ===== REVIEW PAGINATION =====
function initReviewPagination() {
    const reviewContainer = document.querySelector('.reviews-grid');
    const paginationContainer = document.querySelector('.review-pagination');
    
    if (!reviewContainer || !paginationContainer) return;
    
    const reviews = reviewContainer.children;
    const reviewsPerPage = 6;
    const totalPages = Math.ceil(reviews.length / reviewsPerPage);
    
    // Create pagination
    for (let i = 1; i <= totalPages; i++) {
        const pageLink = document.createElement('a');
        pageLink.href = '#';
        pageLink.className = 'pagination-item' + (i === 1 ? ' active' : '');
        pageLink.textContent = i;
        pageLink.dataset.page = i;
        
        pageLink.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Update active class
            paginationContainer.querySelectorAll('.pagination-item').forEach(item => {
                item.classList.remove('active');
            });
            this.classList.add('active');
            
            // Show reviews for selected page
            const pageNum = parseInt(this.dataset.page);
            const start = (pageNum - 1) * reviewsPerPage;
            const end = start + reviewsPerPage;
            
            Array.from(reviews).forEach((review, index) => {
                if (index >= start && index < end) {
                    review.style.display = 'block';
                    setTimeout(() => {
                        review.style.opacity = '1';
                        review.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    review.style.opacity = '0';
                    review.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        review.style.display = 'none';
                    }, 300);
                }
            });
        });
        
        paginationContainer.appendChild(pageLink);
    }
    
    // Initially hide reviews beyond first page
    Array.from(reviews).forEach((review, index) => {
        if (index >= reviewsPerPage) {
            review.style.display = 'none';
        }
    });
}

// ===== UTILITY FUNCTIONS =====

// Show notification
function showNotification(message, type = 'info') {
    // Check if notification container exists
    let notificationContainer = document.querySelector('.notification-container');
    
    if (!notificationContainer) {
        notificationContainer = document.createElement('div');
        notificationContainer.className = 'notification-container';
        document.body.appendChild(notificationContainer);
        
        // Add styles dynamically
        const style = document.createElement('style');
        style.textContent = `
            .notification-container {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 10000;
            }
            
            .notification {
                background: white;
                color: var(--primary-dark);
                padding: 15px 25px;
                border-radius: 10px;
                box-shadow: 0 5px 20px rgba(0,0,0,0.15);
                margin-bottom: 10px;
                transform: translateX(100%);
                animation: slideIn 0.3s forwards;
                border-left: 4px solid;
                font-size: 14px;
                min-width: 300px;
            }
            
            .notification.success {
                border-left-color: #28a745;
            }
            
            .notification.error {
                border-left-color: #dc3545;
            }
            
            .notification.warning {
                border-left-color: #ffc107;
            }
            
            .notification.info {
                border-left-color: var(--primary-orange);
            }
            
            @keyframes slideIn {
                to {
                    transform: translateX(0);
                }
            }
            
            @keyframes slideOut {
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 
                           type === 'error' ? 'fa-exclamation-circle' :
                           type === 'warning' ? 'fa-exclamation-triangle' : 
                           'fa-info-circle'}" 
               style="color: ${type === 'success' ? '#28a745' : 
                               type === 'error' ? '#dc3545' :
                               type === 'warning' ? '#ffc107' : 
                               'var(--primary-orange)'};"></i>
            <span>${message}</span>
            <i class="fas fa-times" style="margin-left: auto; cursor: pointer;" onclick="this.parentElement.parentElement.remove()"></i>
        </div>
    `;
    
    notificationContainer.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s forwards';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Track events (for analytics)
function trackEvent(category, action, label) {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
    
    // Also log to console in development
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        console.log('Track:', { category, action, label });
    }
}

// Email validation
function isValidEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

// ===== LOAD MORE FUNCTIONALITY =====
function initLoadMore(buttonSelector, itemsSelector, itemsPerPage = 6) {
    const loadMoreBtn = document.querySelector(buttonSelector);
    const items = document.querySelectorAll(itemsSelector);
    
    if (!loadMoreBtn || items.length === 0) return;
    
    let currentPage = 1;
    const totalItems = items.length;
    
    // Initially hide items beyond first page
    for (let i = itemsPerPage; i < totalItems; i++) {
        items[i].style.display = 'none';
    }
    
    loadMoreBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        const start = currentPage * itemsPerPage;
        const end = Math.min(start + itemsPerPage, totalItems);
        
        for (let i = start; i < end; i++) {
            items[i].style.display = 'block';
            items[i].classList.add('fade-in');
        }
        
        currentPage++;
        
        if (end >= totalItems) {
            this.style.display = 'none';
        }
        
        trackEvent('Load More', 'Click', buttonSelector);
    });
}

// ===== IMAGE LAZY LOADING =====
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.dataset.src;
                    
                    if (src) {
                        img.src = src;
                        img.classList.add('loaded');
                    }
                    
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// ===== FORM VALIDATION =====
function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
            
            // Remove error class on input
            input.addEventListener('input', function() {
                this.classList.remove('error');
            }, { once: true });
        }
    });
    
    return isValid;
}

// ===== INITIALIZE ALL ON PAGE LOAD =====
window.addEventListener('load', function() {
    // Initialize lazy loading
    initLazyLoading();
    
    // Add fade-in animation to elements
    document.querySelectorAll('.service-card, .blog-card, .review-card, .portfolio-item').forEach(el => {
        el.classList.add('fade-in');
    });
    
    // Preload images
    preloadImages();
});

// ===== PRELOAD IMPORTANT IMAGES =====
function preloadImages() {
    const importantImages = [
        'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
        'https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
        'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80'
    ];
    
    importantImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// ===== EXPORT FUNCTIONS FOR GLOBAL USE =====
window.showNotification = showNotification;
window.trackEvent = trackEvent;
window.isValidEmail = isValidEmail;