/**
 * Vitacare Pharmacy — script.js
 * Handles: navbar scroll, mobile nav, scroll reveal,
 * smooth scroll, back-to-top, contact form validation,
 * counters, FAQ polish, footer year
 */

(function () {
  'use strict';

  /* -------------------------------------------------------
     UTILITY: throttle
  ------------------------------------------------------- */
  function throttle(fn, wait) {
    let last = 0;
    return function (...args) {
      const now = Date.now();
      if (now - last >= wait) {
        last = now;
        fn.apply(this, args);
      }
    };
  }

  /* -------------------------------------------------------
     1. NAVBAR SCROLL BEHAVIOUR
  ------------------------------------------------------- */
  const mainNav = document.getElementById('mainNav');

  function handleNavScroll() {
    if (!mainNav) return;
    if (window.scrollY > 60) {
      mainNav.classList.add('scrolled');
    } else {
      mainNav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', throttle(handleNavScroll, 80), { passive: true });
  handleNavScroll(); // run on load

  /* -------------------------------------------------------
     2. MOBILE NAV — close on link click
  ------------------------------------------------------- */
  const navbarCollapse = document.getElementById('navbarNav');
  if (navbarCollapse) {
    const navLinks = navbarCollapse.querySelectorAll('.nav-link');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse && navbarCollapse.classList.contains('show')) {
          bsCollapse.hide();
        }
      });
    });
  }

  /* -------------------------------------------------------
     3. SCROLL REVEAL
  ------------------------------------------------------- */
  const revealSelectors = [
    '.reveal-fade-up',
    '.reveal-fade-left',
    '.reveal-fade-right',
    '.reveal-pop',
  ];

  const revealElements = document.querySelectorAll(revealSelectors.join(','));

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: show all immediately for older browsers
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* -------------------------------------------------------
     4. SMOOTH SCROLL for anchor links
  ------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navH = mainNav ? mainNav.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - navH - 20;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* -------------------------------------------------------
     5. BACK TO TOP BUTTON
  ------------------------------------------------------- */
  const backToTopBtn = document.getElementById('backToTop');

  if (backToTopBtn) {
    window.addEventListener(
      'scroll',
      throttle(function () {
        if (window.scrollY > 400) {
          backToTopBtn.classList.add('visible');
        } else {
          backToTopBtn.classList.remove('visible');
        }
      }, 100),
      { passive: true }
    );

    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* -------------------------------------------------------
     6. COUNTER ANIMATIONS
  ------------------------------------------------------- */
  const counters = document.querySelectorAll('.counter, .stat-num[data-count]');

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(target)) return;
    const duration = 1800;
    const startTime = performance.now();

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function step(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      const current = Math.floor(eased * target);

      // Format large numbers with commas
      el.textContent = current >= 1000 ? current.toLocaleString('en-GB') : current;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target >= 1000 ? target.toLocaleString('en-GB') : target;
      }
    }

    requestAnimationFrame(step);
  }

  if (counters.length > 0 && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach(function (counter) {
      counterObserver.observe(counter);
    });
  }

  /* -------------------------------------------------------
     7. CONTACT FORM VALIDATION
  ------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    const submitBtn = document.getElementById('contactSubmitBtn');
    const btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;
    const btnLoading = submitBtn ? submitBtn.querySelector('.btn-loading') : null;
    const formSuccess = document.getElementById('formSuccess');
    const formError = document.getElementById('formError');

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      e.stopPropagation();

      // Hide any previous messages
      if (formSuccess) formSuccess.classList.add('d-none');
      if (formError) formError.classList.add('d-none');

      // Native Bootstrap validation
      if (!contactForm.checkValidity()) {
        contactForm.classList.add('was-validated');
        // Focus the first invalid field
        const firstInvalid = contactForm.querySelector(':invalid');
        if (firstInvalid) {
          firstInvalid.focus();
          firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }

      contactForm.classList.add('was-validated');

      // Show loading state
      if (submitBtn) submitBtn.disabled = true;
      if (btnText) btnText.classList.add('d-none');
      if (btnLoading) btnLoading.classList.remove('d-none');

      // Simulate submission (replace with real fetch to your backend/formspree)
      setTimeout(function () {
        // Reset loading
        if (submitBtn) submitBtn.disabled = false;
        if (btnText) btnText.classList.remove('d-none');
        if (btnLoading) btnLoading.classList.add('d-none');

        // Show success
        if (formSuccess) {
          formSuccess.classList.remove('d-none');
          formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        // Reset form
        contactForm.reset();
        contactForm.classList.remove('was-validated');
      }, 1400);

      /*
       * TO WIRE UP A REAL BACKEND, replace the setTimeout above with:
       *
       * const data = new FormData(contactForm);
       * fetch('https://formspree.io/f/YOUR_FORM_ID', {
       *   method: 'POST',
       *   body: data,
       *   headers: { 'Accept': 'application/json' }
       * })
       * .then(response => {
       *   if (response.ok) {
       *     formSuccess.classList.remove('d-none');
       *     contactForm.reset();
       *     contactForm.classList.remove('was-validated');
       *   } else {
       *     formError.classList.remove('d-none');
       *   }
       * })
       * .catch(() => {
       *   formError.classList.remove('d-none');
       * })
       * .finally(() => {
       *   submitBtn.disabled = false;
       *   btnText.classList.remove('d-none');
       *   btnLoading.classList.add('d-none');
       * });
       */
    });

    // Live inline validation — validate fields on blur
    const formInputs = contactForm.querySelectorAll('.vc-input');
    formInputs.forEach(function (input) {
      input.addEventListener('blur', function () {
        if (contactForm.classList.contains('was-validated')) return;
        if (!this.checkValidity()) {
          this.classList.add('is-invalid');
          this.classList.remove('is-valid');
        } else {
          this.classList.remove('is-invalid');
          this.classList.add('is-valid');
        }
      });
    });
  }

  /* -------------------------------------------------------
     8. FAQ ACCORDION POLISH
     Smooth icon rotation on open/close
  ------------------------------------------------------- */
  const accordionBtns = document.querySelectorAll('.accordion-button');
  accordionBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      // Bootstrap handles aria, we just add a subtle class
      const isExpanding = this.classList.contains('collapsed');
      if (isExpanding) {
        this.closest('.accordion-item') &&
          this.closest('.accordion-item').classList.add('is-open');
      } else {
        this.closest('.accordion-item') &&
          this.closest('.accordion-item').classList.remove('is-open');
      }
    });
  });

  /* -------------------------------------------------------
     9. FOOTER YEAR
  ------------------------------------------------------- */
  const yearSpans = document.querySelectorAll('#footerYear');
  const currentYear = new Date().getFullYear();
  yearSpans.forEach(function (span) {
    span.textContent = currentYear;
  });

  /* -------------------------------------------------------
     10. ACTIVE NAV LINK HIGHLIGHTING
     Adds 'active' class to the nav link matching current page
  ------------------------------------------------------- */
  (function highlightActiveNav() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.vc-navbar .nav-link').forEach(function (link) {
      const href = link.getAttribute('href');
      if (href === currentPath || (currentPath === '' && href === 'index.html')) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    });
  })();

  /* -------------------------------------------------------
     11. HERO CARD CLUSTER — subtle floating animation
  ------------------------------------------------------- */
  const heroCards = document.querySelectorAll('.hc');
  if (heroCards.length) {
    heroCards.forEach(function (card, i) {
      const delay = i * 0.6;
      const amplitude = 6 + i * 2;
      card.style.animation = `float-card ${2.8 + i * 0.4}s ease-in-out ${delay}s infinite alternate`;
    });

    // Inject keyframes if not already present
    if (!document.getElementById('vc-float-keyframes')) {
      const style = document.createElement('style');
      style.id = 'vc-float-keyframes';
      style.textContent = `
        @keyframes float-card {
          from { transform: translateY(0px); }
          to   { transform: translateY(-8px); }
        }
      `;
      document.head.appendChild(style);
    }
  }

  /* -------------------------------------------------------
     12. SMOOTH PAGE ENTRY — fade in body on load
  ------------------------------------------------------- */
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.3s ease';
  window.addEventListener('load', function () {
    document.body.style.opacity = '1';
  });

})();
