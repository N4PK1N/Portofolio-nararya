document.addEventListener('DOMContentLoaded', () => {
    
    // --- Minimal Custom Cursor ---
    const cursorDot = document.querySelector('.cursor-dot');
    
    document.addEventListener('mousemove', (e) => {
        // Smooth immediate tracking using transform for performance
        cursorDot.style.left = e.clientX + 'px';
        cursorDot.style.top = e.clientY + 'px';
    });

    // Hover state expansion
    const interactables = document.querySelectorAll('a, .swiss-btn');
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorDot.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursorDot.classList.remove('hover');
        });
    });

    // Nav link active state toggle
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // --- Swiss Parallax & Scroll Features ---
    const parallaxElements = document.querySelectorAll('.parallax');
    const backToTop = document.querySelector('.back-to-top');
    
    let scrollY = window.scrollY;
    let ticking = false;

    window.addEventListener('scroll', () => {
        scrollY = window.scrollY;
        
        // Toggle floating back-to-top button
        if (backToTop) {
            if (scrollY > 400) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        }

        if (!ticking) {
            window.requestAnimationFrame(() => {
                parallaxElements.forEach(el => {
                    const speed = el.getAttribute('data-speed');
                    // Smooth subtle translation
                    const yPos = -(scrollY * speed);
                    el.style.transform = `translateY(${yPos}px)`;
                });
                ticking = false;
            });
            ticking = true;
        }
    });


    // --- Elegant Mask & Fade Reveals ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                // Remove class to allow re-animation when scrolling back
                entry.target.classList.remove('visible');
            }
        });
    }, observerOptions);

    // Observe text masks
    const maskWraps = document.querySelectorAll('.mask-wrap');
    maskWraps.forEach(el => observer.observe(el));

    // Observe fade-up elements
    const fadeElements = document.querySelectorAll('.reveal-up');
    fadeElements.forEach(el => observer.observe(el));

});
