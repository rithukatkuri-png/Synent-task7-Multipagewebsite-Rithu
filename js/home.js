/* ============================================
   HOME PAGE JS - Aureon Studio
   ============================================ */

'use strict';

// ─── Particle System ──────────────────────────
(function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const count = 40;
  const colors = ['rgba(167,139,250,0.7)', 'rgba(96,165,250,0.7)', 'rgba(52,211,153,0.5)', 'rgba(34,211,238,0.5)'];

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    const size = Math.random() * 3 + 1;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 15;

    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      left: ${left}%;
      animation-duration: ${duration}s;
      animation-delay: -${delay}s;
      box-shadow: 0 0 ${size * 2}px ${color};
    `;

    container.appendChild(particle);
  }
})();

// ─── Hero Text Typing Effect ──────────────────
(function initHeroAnimation() {
  const heroTitle = document.querySelector('.hero-title');
  if (!heroTitle) return;

  // Add stagger to hero elements
  const heroElements = document.querySelectorAll('.hero-content .reveal-up');
  heroElements.forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.15 + 0.3}s`;
  });
})();

// ─── Floating Cards Mouse Parallax ────────────
(function initFloatingParallax() {
  const floatCards = document.querySelectorAll('.hero-card-float');
  const heroOrb = document.querySelector('.hero-orb');
  if (!floatCards.length) return;

  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    floatCards.forEach((card, i) => {
      const depth = (i + 1) * 8;
      card.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
    });

    if (heroOrb) {
      heroOrb.style.transform = `translate(${x * 5}px, ${y * 5}px)`;
    }
  });
})();

// ─── Service Cards Hover Glow ─────────────────
(function initServiceCardGlow() {
  const cards = document.querySelectorAll('.service-preview-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      card.style.setProperty('--mouse-x', x + '%');
      card.style.setProperty('--mouse-y', y + '%');
    });
  });
})();

// ─── Stats Counter (triggered by loader) ──────
window.addEventListener('load', () => {
  setTimeout(() => {
    // Re-trigger counters after loader
    const counters = document.querySelectorAll('.stat-num[data-target]');
    counters.forEach(el => {
      const target = parseInt(el.dataset.target);
      if (el.textContent === '0') {
        // Will be handled by global.js IntersectionObserver
      }
    });
  }, 1800);
});

// ─── Testimonial Auto-scroll ──────────────────
(function initTestimonialScroll() {
  const grid = document.querySelector('.testimonials-grid');
  if (!grid) return;

  // Add subtle entrance stagger
  const cards = grid.querySelectorAll('.testimonial-card');
  cards.forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.15}s`;
  });
})();

// ─── Feature Cards Interactive Glow ──────────
(function initFeatureGlow() {
  const cards = document.querySelectorAll('.feature-card');

  cards.forEach(card => {
    const glow = card.querySelector('.card-glow');
    if (!glow) return;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      glow.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(124, 58, 237, 0.2), transparent 60%)`;
    });
  });
})();
