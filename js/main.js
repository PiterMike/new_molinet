/* =========================================================
   MOLINET — main.js
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ===========================
     NAVBAR — scroll effect
     =========================== */
  const navbar = document.getElementById('navbar');

  const onScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Run on load in case page is already scrolled


  /* ===========================
     MOBILE MENU — hamburguesa
     =========================== */
  const burger       = document.querySelector('.burger');
  const mobileMenu   = document.getElementById('mobile-menu');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mobileClose  = document.querySelector('.mobile-close');
  const mobileLinks  = document.querySelectorAll('.mobile-menu a');

  const openMenu = () => {
    mobileMenu.classList.add('is-open');
    mobileOverlay.classList.add('is-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    mobileOverlay.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    mobileMenu.classList.remove('is-open');
    mobileOverlay.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    mobileOverlay.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  burger.addEventListener('click', openMenu);
  mobileClose.addEventListener('click', closeMenu);
  mobileOverlay.addEventListener('click', closeMenu);
  mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

  // Close with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
      closeMenu();
    }
  });


  /* ===========================
     HERO ARROW — smooth scroll
     =========================== */
  const heroArrow = document.querySelector('.hero-arrow');
  if (heroArrow) {
    heroArrow.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector('#about-us');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }


  /* ===========================
     SCROLL REVEAL — IntersectionObserver
     =========================== */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


  /* ===========================
     CAROUSEL
     =========================== */
  const slides    = Array.from(document.querySelectorAll('.carousel-image'));
  const dotsWrap  = document.getElementById('carousel-dots');
  let currentSlide = 0;
  let autoplayTimer = null;

  // Build dots dynamically
  if (dotsWrap && slides.length > 0) {
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' is-active' : '');
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Imatge ${i + 1}`);
      dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      dot.addEventListener('click', () => {
        goToSlide(i);
        resetAutoplay();
      });
      dotsWrap.appendChild(dot);
    });
  }

  const getDots = () => Array.from(dotsWrap ? dotsWrap.querySelectorAll('.carousel-dot') : []);

  const showSlide = (index) => {
    const dots = getDots();
    slides.forEach((slide, i) => {
      const isActive = i === index;
      slide.classList.toggle('active', isActive);
    });
    dots.forEach((dot, i) => {
      const isActive = i === index;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
    currentSlide = index;
  };

  const goToSlide = (index) => {
    showSlide((index + slides.length) % slides.length);
  };

  // Expose globally for inline onclick handlers in HTML
  window.nextSlide = () => {
    goToSlide(currentSlide + 1);
    resetAutoplay();
  };

  window.prevSlide = () => {
    goToSlide(currentSlide - 1);
    resetAutoplay();
  };

  // Autoplay
  const startAutoplay = () => {
    autoplayTimer = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 4000);
  };

  const resetAutoplay = () => {
    clearInterval(autoplayTimer);
    startAutoplay();
  };

  if (slides.length > 0) {
    showSlide(0);
    startAutoplay();
  }

  // Pause autoplay when tab is hidden
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearInterval(autoplayTimer);
    } else {
      startAutoplay();
    }
  });

  // Touch swipe support
  const carouselEl = document.querySelector('.carousel');
  if (carouselEl) {
    let touchStartX = 0;
    carouselEl.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });

    carouselEl.addEventListener('touchend', (e) => {
      const delta = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(delta) > 40) {
        delta > 0 ? window.nextSlide() : window.prevSlide();
      }
    }, { passive: true });
  }

});
