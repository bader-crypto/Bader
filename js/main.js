/* =============================================
   Bader – Main JavaScript
   ============================================= */

(function () {
  'use strict';

  /* ---------- Sticky nav shadow ---------- */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  /* ---------- Mobile menu ---------- */
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  navToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const isOpen = mobileMenu.classList.contains('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });

  /* ---------- Billing toggle (monthly / annual) ---------- */
  const billingToggle = document.getElementById('billingToggle');
  const priceAmounts = document.querySelectorAll('.price-card__amount');
  let isAnnual = false;

  billingToggle.addEventListener('click', () => {
    isAnnual = !isAnnual;
    billingToggle.setAttribute('aria-checked', isAnnual);
    updatePrices();
  });

  function updatePrices() {
    priceAmounts.forEach(el => {
      const monthly = el.dataset.monthly;
      const annual  = el.dataset.annual;
      const value   = isAnnual ? annual : monthly;

      el.style.opacity = '0';
      el.style.transform = 'translateY(4px)';

      setTimeout(() => {
        el.textContent = value === '0' ? 'Free' : '$' + value;
        el.style.transition = 'opacity .2s, transform .2s';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 120);
    });
  }

  /* ---------- Feature comparison table toggle ---------- */
  const compareToggle = document.getElementById('compareToggle');
  const compareTable  = document.getElementById('compareTable');

  compareToggle.addEventListener('click', () => {
    const isOpen = compareTable.classList.toggle('open');
    compareToggle.classList.toggle('open', isOpen);
    compareToggle.querySelector('span').textContent = isOpen
      ? 'Hide feature comparison'
      : 'Compare all features';
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item__question').forEach(btn => {
    btn.addEventListener('click', () => {
      const answer  = btn.nextElementSibling;
      const isOpen  = btn.getAttribute('aria-expanded') === 'true';
      const allBtns = document.querySelectorAll('.faq-item__question');

      // Close all
      allBtns.forEach(b => {
        b.setAttribute('aria-expanded', 'false');
        b.nextElementSibling.classList.remove('open');
      });

      // Open clicked (unless it was already open)
      if (!isOpen) {
        btn.setAttribute('aria-expanded', 'true');
        answer.classList.add('open');
      }
    });
  });

  /* ---------- Scroll-reveal animations ---------- */
  const revealEls = document.querySelectorAll(
    '.feature-card, .step, .testimonial-card, .price-card, .faq-item'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = `opacity .5s ease ${(i % 4) * 0.08}s, transform .5s ease ${(i % 4) * 0.08}s`;
      observer.observe(el);
    });
  }

  /* ---------- Smooth scroll for anchor links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 72; // nav height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---------- Active nav link highlight ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'));
        const active = document.querySelector(`.nav__links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

  // Active nav link style (injected)
  const style = document.createElement('style');
  style.textContent = '.nav__links a.active { color: var(--color-text); }';
  document.head.appendChild(style);

})();
