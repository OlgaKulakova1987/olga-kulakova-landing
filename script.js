// =============================================
// ОЛЬГА КУЛАКОВА — LANDING PAGE SCRIPTS
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  // --- NAVBAR SCROLL EFFECT ---
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // --- MOBILE NAV TOGGLE ---
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const isOpen = navLinks.classList.contains('open');
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // --- SCROLL REVEAL ---
  const revealElements = document.querySelectorAll(
    '.pain-card, .approach-card, .service-card, .testimonial-card, .about-content, .about-image-wrap, .contact-info, .contact-form-wrap'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const siblings = Array.from(entry.target.parentElement.children).filter(el => el.classList.contains('reveal'));
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, Math.min(idx * 120, 480));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px 0px 0px' });

  revealElements.forEach(el => observer.observe(el));

  // Immediately reveal elements already in or near viewport on load
  setTimeout(() => {
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 100) {
        el.classList.add('visible');
      }
    });
  }, 50);

  // --- SERVICE CARD CTA → PRE-FILL FORM ---
  document.querySelectorAll('[data-service]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const service = btn.getAttribute('data-service');
      const serviceSelect = document.getElementById('service');
      if (serviceSelect) {
        for (let opt of serviceSelect.options) {
          if (opt.value === service) {
            serviceSelect.value = service;
            break;
          }
        }
      }
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        document.getElementById('name').focus();
      }, 600);
    });
  });

  // --- CONTACT FORM SUBMISSION ---
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Basic validation
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const email = document.getElementById('email').value.trim();

      if (!name || !phone || !email) {
        showFormError('Пожалуйста, заполни обязательные поля: имя, телефон и email.');
        return;
      }

      if (!isValidEmail(email)) {
        showFormError('Пожалуйста, введи корректный email адрес.');
        return;
      }

      // Show loading state
      const btnText = contactForm.querySelector('.btn-text');
      const btnLoading = contactForm.querySelector('.btn-loading');
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      btnText.style.display = 'none';
      btnLoading.style.display = 'inline';
      submitBtn.disabled = true;

      // Collect form data
      const formData = {
        name,
        phone,
        email,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value.trim(),
        timestamp: new Date().toLocaleString('ru-RU')
      };

      // Send to Formspree (replace FORM_ID with your Formspree form ID)
      // OR send via Telegram bot (see PAYMENT_SETUP.md)
      try {
        const FORMSPREE_ID = 'YOUR_FORMSPREE_ID'; // Replace with your Formspree form ID

        if (FORMSPREE_ID !== 'YOUR_FORMSPREE_ID') {
          const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(formData)
          });

          if (!response.ok) throw new Error('Form submission failed');
        }

        // Show success (works even without real Formspree ID for demo)
        contactForm.style.display = 'none';
        formSuccess.style.display = 'block';

        // Track conversion (if analytics added)
        if (typeof gtag !== 'undefined') {
          gtag('event', 'form_submit', { event_category: 'contact', event_label: formData.service });
        }

      } catch (err) {
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
        submitBtn.disabled = false;
        showFormError('Что-то пошло не так. Напиши мне напрямую в Telegram или WhatsApp.');
      }
    });
  }

  function showFormError(msg) {
    let errorEl = document.getElementById('formError');
    if (!errorEl) {
      errorEl = document.createElement('p');
      errorEl.id = 'formError';
      errorEl.style.cssText = 'color:#C8566A;font-size:0.85rem;text-align:center;margin-top:-8px;';
      contactForm.querySelector('button').before(errorEl);
    }
    errorEl.textContent = msg;
    setTimeout(() => { if (errorEl) errorEl.textContent = ''; }, 5000);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // --- SMOOTH ANCHOR SCROLL ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // --- ACTIVE NAV LINK ON SCROLL ---
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

});
