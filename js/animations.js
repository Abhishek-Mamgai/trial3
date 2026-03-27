/* =============================================
   FoodConnect — Premium Animation Engine
   High-fidelity scroll reveals, page loader,
   scroll progress, parallax, and counters
   ============================================= */

(function () {
  'use strict';

  /* ==========================================
     PAGE LOADER
     ========================================== */
  function initPageLoader() {
    const loader = document.querySelector('.page-loader');
    if (!loader) return;

    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('loaded');
        // Trigger hero cinematic after loader
        setTimeout(() => {
          document.querySelectorAll('.hero-cinematic').forEach(h => h.classList.add('play'));
        }, 200);
      }, 600);
    });

    // Fallback: force hide after 3s
    setTimeout(() => {
      loader.classList.add('loaded');
      document.querySelectorAll('.hero-cinematic').forEach(h => h.classList.add('play'));
    }, 3000);
  }

  /* ==========================================
     SCROLL REVEAL (IntersectionObserver)
     ========================================== */
  function initScrollReveal() {
    const elements = document.querySelectorAll('[data-animate]');
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ==========================================
     SCROLL PROGRESS BAR
     ========================================== */
  function initScrollProgress() {
    const bar = document.querySelector('.scroll-progress');
    if (!bar) return;

    function updateProgress() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = progress + '%';
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  /* ==========================================
     COUNTER ANIMATION
     ========================================== */
  function initCounters() {
    const counters = document.querySelectorAll('[data-target]');
    if (!counters.length) return;

    function easeOutExpo(t) {
      return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    }

    function formatNum(n) {
      return n >= 1000 ? n.toLocaleString() : n.toString();
    }

    function animateCounter(el) {
      const target = parseInt(el.getAttribute('data-target'), 10);
      const duration = 2200;
      const start = performance.now();

      function tick(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const value = Math.floor(target * easeOutExpo(progress));
        el.textContent = formatNum(value);

        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = formatNum(target);
          el.classList.add('counting');
          setTimeout(() => el.classList.remove('counting'), 300);
        }
      }

      requestAnimationFrame(tick);
    }

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((c) => counterObserver.observe(c));
  }

  /* ==========================================
     BAR CHART FILLS
     ========================================== */
  function initBarCharts() {
    const bars = document.querySelectorAll('.bar-fill[data-width]');
    if (!bars.length) return;

    const barObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const width = entry.target.getAttribute('data-width');
            entry.target.style.width = width;
            barObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    bars.forEach((bar) => barObserver.observe(bar));
  }

  /* ==========================================
     RIPPLE EFFECT ON BUTTONS
     ========================================== */
  function initRippleEffect() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.ripple-effect, .btn-ripple');
      if (!btn) return;

      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const size = Math.max(rect.width, rect.height) * 2;

      const wave = document.createElement('span');
      wave.classList.add('ripple-wave');
      wave.style.width = wave.style.height = size + 'px';
      wave.style.left = x - size / 2 + 'px';
      wave.style.top = y - size / 2 + 'px';
      btn.appendChild(wave);

      wave.addEventListener('animationend', () => wave.remove());
    });
  }

  /* ==========================================
     MAGNETIC TILT ON CARDS (subtle 3D)
     ========================================== */
  function initMagneticCards() {
    const cards = document.querySelectorAll('.magnetic-card');
    if (!cards.length) return;

    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -3;
        const rotateY = ((x - centerX) / centerX) * 3;

        card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.01)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ==========================================
     NAVBAR SCROLL EFFECT
     ========================================== */
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
  }

  /* ==========================================
     MOBILE MENU
     ========================================== */
  function initMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const links = document.getElementById('navLinks');
    if (!btn || !links) return;

    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      links.classList.toggle('open');
    });

    links.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        btn.classList.remove('active');
        links.classList.remove('open');
      });
    });
  }

  /* ==========================================
     PARALLAX LIGHT (background orbs float with scroll)
     ========================================== */
  function initParallaxOrbs() {
    const orbs = document.querySelectorAll('.bg-orb');
    if (!orbs.length) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          orbs.forEach((orb, i) => {
            const speed = 0.03 + i * 0.015;
            orb.style.transform = `translateY(${scrollY * speed}px)`;
          });
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ==========================================
     SMOOTH SCROLL ANCHORS
     ========================================== */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (id === '#') return;
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ==========================================
     INITIALIZE EVERYTHING
     ========================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initPageLoader();
    initScrollReveal();
    initScrollProgress();
    initCounters();
    initBarCharts();
    initRippleEffect();
    initMagneticCards();
    initNavbar();
    initMobileMenu();
    initParallaxOrbs();
    initSmoothScroll();
  });
})();
