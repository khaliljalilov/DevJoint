'use strict';

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initHeaderOffset();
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
   2. Header hündürlüyünü dəqiq ölç → CSS-də scroll-margin-top üçün istifadə olunur
      (mobil/tablet/desktop-da header hündürlüyü fərqli olduğu üçün statik dəyər kifayət etmir)
--------------------------------------------------- */
function initHeaderOffset() {
    const header = document.querySelector('.header');
    if (!header) return;

    const updateOffset = () => {
        const height = header.offsetHeight;
        document.documentElement.style.setProperty('--header-offset', `${height + 12}px`);
    };

    updateOffset();
    window.addEventListener('resize', updateOffset);
    window.addEventListener('orientationchange', updateOffset);
}

/* ---------------------------------------------------
   3. Scroll edildikdə header-ə kölgə əlavə et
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
   4. Scroll zamanı aktiv nav linkini izlə (Scrollspy)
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
   5. Statistika rəqəmlərini görünəndə sayaraq animasiya et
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
   6. Əlaqə formasının validasiyası + göndərmə simulyasiyası
      Tələblər: boş sahə yoxlanışı, email regex, hər sahə üçün xəta mesajı
--------------------------------------------------- */
function initContactForm() {
    const form = document.querySelector('.contact__form');
    if (!form) return;

    // Brauzerin öz validasiya pəncərələrini söndür — yalnız bizim custom xəta mesajları görünsün
    form.setAttribute('novalidate', 'novalidate');

    const nameInput = form.querySelector('#user-name');
    const emailInput = form.querySelector('#user-email');
    const messageInput = form.querySelector('#user-message');
    const submitBtn = form.querySelector('.form__submit-btn');
    const originalBtnText = submitBtn ? submitBtn.textContent : '';

    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const fields = [
        {
            input: nameInput,
            validate: (value) => {
                if (!value.trim()) return 'Ad və soyadınızı daxil edin.';
                if (value.trim().length < 2) return 'Ad ən azı 2 simvoldan ibarət olmalıdır.';
                return '';
            }
        },
        {
            input: emailInput,
            validate: (value) => {
                if (!value.trim()) return 'E-poçt ünvanınızı daxil edin.';
                if (!EMAIL_REGEX.test(value.trim())) return 'E-poçt düzgün formatda deyil (məs. ali@example.com).';
                return '';
            }
        },
        {
            input: messageInput,
            validate: (value) => {
                if (!value.trim()) return 'Mesajınızı daxil edin.';
                if (value.trim().length < 10) return 'Mesaj ən azı 10 simvoldan ibarət olmalıdır.';
                return '';
            }
        }
    ];

    // Hər sahə üçün xəta mesajı elementini yarat (varsa təkrar yaratma)
    fields.forEach(field => {
        if (!field.input) return;
        const group = field.input.closest('.form__group');
        let errorEl = group.querySelector('.form__error');
        if (!errorEl) {
            errorEl = document.createElement('span');
            errorEl.className = 'form__error';
            errorEl.id = `${field.input.id}-error`;
            errorEl.setAttribute('role', 'alert');
            group.appendChild(errorEl);
        }
        field.errorEl = errorEl;
        field.input.setAttribute('aria-describedby', errorEl.id);

        // İstifadəçi yazmağa başlayanda o sahənin xətasını təmizlə
        field.input.addEventListener('input', () => clearFieldError(field));
    });

    const showFieldError = (field, message) => {
        field.input.classList.add('is-invalid');
        field.input.setAttribute('aria-invalid', 'true');
        field.errorEl.textContent = message;
        field.errorEl.classList.add('is-visible');
    };

    const clearFieldError = (field) => {
        field.input.classList.remove('is-invalid');
        field.input.removeAttribute('aria-invalid');
        field.errorEl.textContent = '';
        field.errorEl.classList.remove('is-visible');
    };

    const validateAll = () => {
        let firstInvalid = null;
        let isValid = true;

        fields.forEach(field => {
            if (!field.input) return;
            const message = field.validate(field.input.value);
            if (message) {
                isValid = false;
                showFieldError(field, message);
                if (!firstInvalid) firstInvalid = field.input;
            } else {
                clearFieldError(field);
            }
        });

        if (firstInvalid) firstInvalid.focus();
        return isValid;
    };

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!validateAll()) return;

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Göndərilir...';
        }

        // Backend hazır olmadığı üçün göndərməni simulyasiya edirik
        setTimeout(() => {
            form.reset();
            fields.forEach(clearFieldError);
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