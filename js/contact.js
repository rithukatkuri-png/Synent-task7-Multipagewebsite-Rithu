/* ============================================
   CONTACT PAGE JS - Aureon Studio
   ============================================ */

'use strict';

// ─── Form Validation & Submission ─────────────
(function initContactForm() {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const successModal = document.getElementById('successModal');
  const modalClose = document.getElementById('modalClose');
  const modalOk = document.getElementById('modalOk');

  if (!form) return;

  // Real-time validation
  const fields = {
    firstName: { required: true, minLength: 2, label: 'First name' },
    lastName: { required: true, minLength: 2, label: 'Last name' },
    email: { required: true, type: 'email', label: 'Email' },
    service: { required: true, label: 'Service' },
    message: { required: true, minLength: 20, label: 'Message' }
  };

  function validateField(name, value) {
    const rules = fields[name];
    if (!rules) return null;

    if (rules.required && !value.trim()) {
      return `${rules.label} is required`;
    }

    if (rules.minLength && value.trim().length < rules.minLength) {
      return `${rules.label} must be at least ${rules.minLength} characters`;
    }

    if (rules.type === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        return 'Please enter a valid email address';
      }
    }

    return null;
  }

  function showFieldError(name, message) {
    const group = form.querySelector(`#${name}`)?.closest('.form-group');
    const errorEl = document.getElementById(`${name}Error`);
    if (!group) return;

    group.classList.add('error');
    group.classList.remove('success');
    if (errorEl) errorEl.textContent = message;
  }

  function showFieldSuccess(name) {
    const group = form.querySelector(`#${name}`)?.closest('.form-group');
    if (!group) return;

    group.classList.remove('error');
    group.classList.add('success');
    const errorEl = document.getElementById(`${name}Error`);
    if (errorEl) errorEl.textContent = '';
  }

  function clearFieldState(name) {
    const group = form.querySelector(`#${name}`)?.closest('.form-group');
    if (!group) return;
    group.classList.remove('error', 'success');
  }

  // Live validation on blur
  Object.keys(fields).forEach(name => {
    const input = form.querySelector(`#${name}`);
    if (!input) return;

    input.addEventListener('blur', () => {
      const error = validateField(name, input.value);
      if (error) {
        showFieldError(name, error);
      } else if (input.value.trim()) {
        showFieldSuccess(name);
      }
    });

    input.addEventListener('input', () => {
      if (input.closest('.form-group').classList.contains('error')) {
        const error = validateField(name, input.value);
        if (!error) {
          showFieldSuccess(name);
        }
      }
    });
  });

  // Form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    Object.keys(fields).forEach(name => {
      const input = form.querySelector(`#${name}`);
      if (!input) return;

      const error = validateField(name, input.value);
      if (error) {
        showFieldError(name, error);
        isValid = false;
      } else {
        showFieldSuccess(name);
      }
    });

    if (!isValid) {
      // Shake the form
      form.style.animation = 'formShake 0.4s ease';
      setTimeout(() => form.style.animation = '', 400);
      return;
    }

    // Simulate submission
    submitBtn.classList.add('loading');
    submitBtn.querySelector('span').textContent = 'Sending';

    setTimeout(() => {
      submitBtn.classList.remove('loading');
      submitBtn.querySelector('span').textContent = 'Send Message';

      // Show success modal
      if (successModal) {
        successModal.classList.add('active');
      }

      // Reset form
      form.reset();
      Object.keys(fields).forEach(name => clearFieldState(name));
    }, 2000);
  });

  // Modal close
  function closeModal() {
    if (successModal) {
      successModal.classList.remove('active');
    }
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOk) modalOk.addEventListener('click', closeModal);
  if (successModal) {
    successModal.addEventListener('click', (e) => {
      if (e.target === successModal) closeModal();
    });
  }

  // Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Add shake animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes formShake {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-8px); }
      40% { transform: translateX(8px); }
      60% { transform: translateX(-4px); }
      80% { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(style);
})();

// ─── Input Focus Animations ───────────────────
(function initInputAnimations() {
  const inputs = document.querySelectorAll('.input-wrap input, .input-wrap select, .input-wrap textarea');

  inputs.forEach(input => {
    const wrap = input.closest('.input-wrap');
    const icon = wrap?.querySelector('i:first-child');

    input.addEventListener('focus', () => {
      if (icon) {
        icon.style.color = 'var(--neon-purple)';
        icon.style.transform = 'scale(1.1)';
      }
    });

    input.addEventListener('blur', () => {
      if (icon) {
        icon.style.color = '';
        icon.style.transform = '';
      }
    });
  });
})();

// ─── Map Pin Animation ────────────────────────
(function initMapAnimation() {
  const mapWrap = document.querySelector('.map-wrap');
  if (!mapWrap) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        mapWrap.style.opacity = '1';
        mapWrap.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.2 });

  mapWrap.style.opacity = '0';
  mapWrap.style.transform = 'translateY(30px)';
  mapWrap.style.transition = 'opacity 0.7s ease, transform 0.7s ease';

  observer.observe(mapWrap);
})();
