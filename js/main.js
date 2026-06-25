/* ============================================
   PANDA SHOP — Main JavaScript
   Mobile menu, scroll effects, stepper, filters
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ── MOBILE MENU TOGGLE ──
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    // Also find any md:hidden button that could be the hamburger
    const hamburgerBtns = document.querySelectorAll('button');
    hamburgerBtns.forEach(btn => {
        if (btn.querySelector('.material-symbols-outlined') && 
            btn.querySelector('.material-symbols-outlined').textContent.trim() === 'menu') {
            btn.addEventListener('click', toggleMobileMenu);
        }
    });

    if (menuBtn) {
        menuBtn.addEventListener('click', toggleMobileMenu);
    }

    function toggleMobileMenu() {
        if (!mobileMenu) return;
        const isOpen = mobileMenu.style.display === 'flex';
        mobileMenu.style.display = isOpen ? 'none' : 'flex';
        
        // Change icon
        const icon = (menuBtn || this).querySelector('.material-symbols-outlined');
        if (icon) {
            icon.textContent = isOpen ? 'menu' : 'close';
        }
    }

    // Close mobile menu on link click
    if (mobileMenu) {
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.style.display = 'none';
                const icon = document.querySelector('[id="mobile-menu-btn"] .material-symbols-outlined, button .material-symbols-outlined');
                if (icon && icon.textContent === 'close') {
                    icon.textContent = 'menu';
                }
            });
        });
    }

    // ── NAVBAR SCROLL EFFECT ──
    const navbar = document.querySelector('nav');
    if (navbar) {
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            if (currentScroll > 50) {
                navbar.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
            } else {
                navbar.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)';
            }
            lastScroll = currentScroll;
        }, { passive: true });
    }

    // ── SCROLL ANIMATIONS (IntersectionObserver) ──
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    if (animatedElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        animatedElements.forEach(el => observer.observe(el));
    }

    // ── STEPPER (Personalizar page) ──
    const steps = [
        document.getElementById('step-1'),
        document.getElementById('step-2'),
        document.getElementById('step-3')
    ].filter(Boolean);

    if (steps.length > 0) {
        steps.forEach((step, index) => {
            step.addEventListener('click', () => {
                // Reset all
                steps.forEach(s => {
                    s.classList.remove('active-step', 'opacity-100');
                    s.classList.add('opacity-70');
                    s.style.opacity = '0.7';
                    s.style.borderColor = '';
                    s.style.boxShadow = '';
                    s.style.transform = '';
                    const indicator = s.querySelector('.step-indicator');
                    if (indicator) {
                        indicator.classList.remove('active');
                        indicator.style.background = '';
                        indicator.style.color = '';
                        indicator.style.boxShadow = '';
                    }
                });

                // Set active
                step.classList.add('active-step', 'opacity-100');
                step.classList.remove('opacity-70');
                step.style.opacity = '1';
                step.style.borderColor = '#00e3fd';
                step.style.boxShadow = '0 8px 32px rgba(0, 227, 253, 0.15)';
                step.style.transform = 'translateY(-2px)';
                const activeIndicator = step.querySelector('.step-indicator');
                if (activeIndicator) {
                    activeIndicator.classList.add('active');
                    activeIndicator.style.background = '#00e3fd';
                    activeIndicator.style.color = '#1c1b1b';
                    activeIndicator.style.boxShadow = '0 0 0 4px rgba(0, 229, 255, 0.2)';
                }

                // Mark previous as completed
                for (let i = 0; i < index; i++) {
                    const prevIndicator = steps[i].querySelector('.step-indicator');
                    if (prevIndicator) {
                        prevIndicator.classList.add('completed');
                        prevIndicator.classList.remove('active');
                        prevIndicator.style.background = '#000';
                        prevIndicator.style.color = '#fff';
                        prevIndicator.style.boxShadow = '';
                        prevIndicator.innerHTML = '<span class="material-symbols-outlined" style="font-size:16px">check</span>';
                    }
                }
            });
        });
    }

    // ── SMOOTH SCROLL for anchor links ──
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ── CATEGORY FILTER CHIPS (Index portfolio section) ──
    const filterChips = document.querySelectorAll('[data-filter]');
    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChips.forEach(c => {
                c.classList.remove('bg-[#00E5FF]/20', 'font-bold', 'border-[#00E5FF]/50');
                c.classList.add('border-transparent');
            });
            chip.classList.add('bg-[#00E5FF]/20', 'font-bold', 'border-[#00E5FF]/50');
            chip.classList.remove('border-transparent');
        });
    });

    // ── QUANTITY COUNTER (Personalizar page) ──
    const quantityInput = document.querySelector('input[type="number"]');
    if (quantityInput) {
        const btns = quantityInput.parentElement.querySelectorAll('button');
        if (btns.length >= 2) {
            btns[0].addEventListener('click', () => {
                const val = parseInt(quantityInput.value) || 1;
                if (val > 1) quantityInput.value = val - 1;
            });
            btns[1].addEventListener('click', () => {
                const val = parseInt(quantityInput.value) || 1;
                quantityInput.value = val + 1;
            });
        }
    }

    // ── COPYRIGHT YEAR AUTO-UPDATE ──
    document.querySelectorAll('footer').forEach(footer => {
        const text = footer.innerHTML;
        footer.innerHTML = text.replace(/© 2024/g, `© ${new Date().getFullYear()}`);
    });

});
