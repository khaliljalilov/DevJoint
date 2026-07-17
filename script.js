'use strict';

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initHeaderScrollShadow();
    initActiveNavLink();
    initStatsCounter();
    initContactForm();
});

/* ---------------------------------------------------
   1. Tema keçidi (Dark / Light) — localStorage ilə yadda saxlanılır
--------------------------------------------------- */
function initThemeToggle() {
    const themeBtn = document.getElementById('theme-toggle');
    if (!themeBtn) return;

    const icon = themeBtn.querySelector('i');
    const STORAGE_KEY = 'devjoint-theme';

    const applyTheme = (theme) => {
        document.body.classList.toggle('dark-theme', theme === 'dark');
        if (icon) {
            icon.classList.toggle('fa-moon', theme !== 'dark');
            icon.classList.toggle('fa-sun', theme === 'dark');
        }
        themeBtn.setAttribute('aria-pressed', theme === 'dark');
    };

    // Saxlanılmış seçim varsa onu tətbiq et, yoxsa sistem üstünlüyünə bax
    const saved = localStorage.getItem(STORAGE_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(saved || (prefersDark ? 'dark' : 'light'));

    themeBtn.addEventListener('click', () => {
        const isDark = document.body.classList.contains('dark-theme');
        const next = isDark ? 'light' : 'dark';
        applyTheme(next);
        localStorage.setItem(STORAGE_KEY, next);
    });
}

/* ---------------------------------------------------
   2. Scroll edildikdə header-ə kölgə əlavə et
--------------------------------------------------- */
function initHeaderScrollShadow() {
    const header = document.querySelector('.header');
    if (!header) return;

    const toggleShadow = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 10);
    };

    toggleShadow();
    window.addEventListener('scroll', toggleShadow, { passive: true });
}

/* ---------------------------------------------------
   3. Scroll zamanı aktiv nav linkini izlə (Scrollspy)
--------------------------------------------------- */
function initActiveNavLink() {
    const navLinks = document.querySelectorAll('.header__item');
    const sections = Array.from(navLinks)
        .map(link => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            navLinks.forEach(link => link.classList.remove('is-active'));
            const activeLink = document.querySelector(`.header__item[href="#${entry.target.id}"]`);
            if (activeLink) activeLink.classList.add('is-active');
        });
    }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

    sections.forEach(section => observer.observe(section));
}

/* ---------------------------------------------------
   4. Statistika rəqəmlərini görünəndə sayaraq animasiya et
--------------------------------------------------- */
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stats__number');
    if (!statNumbers.length) return;

    const animateCount = (el) => {
        const rawText = el.textContent.trim();
        const numericValue = parseInt(rawText.replace(/\D/g, ''), 10);
        const suffix = rawText.replace(/[\d,]/g, ''); // "k+", "+", "%" kimi hissəni saxla
        if (isNaN(numericValue)) return;

        const duration = 1200;
        const startTime = performance.now();

        const tick = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out
            const current = Math.floor(eased * numericValue);
            el.textContent = current + suffix;

            if (progress < 1) {
                requestAnimationFrame(tick);
            } else {
                el.textContent = numericValue + suffix;
            }
        };

        requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCount(entry.target);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => observer.observe(el));
}

/* ---------------------------------------------------
   5. Əlaqə formasının idarə olunması (validasiya + göndərmə simulyasiyası)
--------------------------------------------------- */
function initContactForm() {
    const form = document.querySelector('.contact__form');
    if (!form) return;

    const submitBtn = form.querySelector('.form__submit-btn');
    const originalBtnText = submitBtn ? submitBtn.textContent : '';

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Göndərilir...';
        }

        // Backend hazır olmadığı üçün göndərməni simulyasiya edirik
        setTimeout(() => {
            form.reset();
            if (submitBtn) {
                submitBtn.textContent = 'Göndərildi ✓';
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText;
                }, 2000);
            }
        }, 900);
    });
}