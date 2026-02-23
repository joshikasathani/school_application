/**
 * Excel Academy - School Management Website
 * Vanilla JavaScript - No frameworks
 * Handles: navigation (hamburger, active link, scroll), form validation
 */

(function () {
  'use strict';

  /* ============================================
     DOM Elements (cached for reuse)
     ============================================ */
  var header = document.getElementById('site-header');
  var mainNav = document.getElementById('main-nav');
  var hamburger = document.getElementById('hamburger');
  var admissionForm = document.getElementById('admission-form');
  var contactForm = document.getElementById('contact-form');

  /* ============================================
     Mobile Hamburger Menu
     Toggles the navigation menu on small screens and animates the icon.
     ============================================ */
  function initHamburger() {
    if (!hamburger || !mainNav) return;

    hamburger.addEventListener('click', function () {
      var isOpen = mainNav.classList.contains('is-open');
      mainNav.classList.toggle('is-open', !isOpen);
      hamburger.classList.toggle('is-active', !isOpen);
      hamburger.setAttribute('aria-expanded', !isOpen);
    });

    var navLinks = mainNav.querySelectorAll('a');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('is-open');
        hamburger.classList.remove('is-active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ============================================
     Header Scroll Effect
     ============================================ */
  function initHeaderScroll() {
    if (!header) return;

    function onScroll() {
      if (window.scrollY > 10) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ============================================
     Set Active Navigation Link
     ============================================ */
  function setActiveNavLink() {
    var path = window.location.pathname;
    var filename = path.split('/').pop() || 'index.html';
    if (filename === '') filename = 'index.html';

    var links = document.querySelectorAll('.main-nav a');
    links.forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === filename || (filename === '' && href === 'index.html')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  /* ============================================
     Form Validation Helpers
     ============================================ */
  function showFieldError(inputId, errorId, message) {
    var input = document.getElementById(inputId);
    var errorEl = document.getElementById(errorId);
    if (input && errorEl) {
      input.classList.add('error');
      errorEl.textContent = message;
    }
  }

  function clearFieldError(inputId, errorId) {
    var input = document.getElementById(inputId);
    var errorEl = document.getElementById(errorId);
    if (input && errorEl) {
      input.classList.remove('error');
      errorEl.textContent = '';
    }
  }

  function validateRequired(value, minLength) {
    var trimmed = (value || '').trim();
    if (trimmed.length === 0) return 'This field is required.';
    if (minLength && trimmed.length < minLength) {
      return 'Please enter at least ' + minLength + ' characters.';
    }
    return null;
  }

  function validateEmail(value) {
    var trimmed = (value || '').trim();
    if (trimmed.length === 0) return 'Email is required.';
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(trimmed)) return 'Please enter a valid email address.';
    return null;
  }

  function validatePhone(value) {
    var trimmed = (value || '').trim();
    if (trimmed.length === 0) return 'Phone number is required.';
    var digits = trimmed.replace(/\D/g, '');
    if (digits.length < 10) return 'Please enter a valid phone number (at least 10 digits).';
    return null;
  }

  function validateSelect(value) {
    if (!value || (value + '').trim() === '') return 'Please select an option.';
    return null;
  }

  /* ============================================
     Admission Form
     ============================================ */
  function initAdmissionForm() {
    if (!admissionForm) return;

    var fields = [
      { inputId: 'admission-name', errorId: 'admission-name-error', validate: function (v) { return validateRequired(v); } },
      { inputId: 'admission-email', errorId: 'admission-email-error', validate: validateEmail },
      { inputId: 'admission-phone', errorId: 'admission-phone-error', validate: validatePhone },
      { inputId: 'admission-class', errorId: 'admission-class-error', validate: function (v) { return validateSelect(v); } }
    ];

    fields.forEach(function (f) {
      var input = document.getElementById(f.inputId);
      if (input) {
        input.addEventListener('input', function () { clearFieldError(f.inputId, f.errorId); });
        input.addEventListener('change', function () { clearFieldError(f.inputId, f.errorId); });
      }
    });

    admissionForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var isValid = true;
      fields.forEach(function (f) {
        var input = document.getElementById(f.inputId);
        var value = input ? input.value : '';
        var msg = f.validate(value);
        if (msg) {
          showFieldError(f.inputId, f.errorId, msg);
          isValid = false;
        } else {
          clearFieldError(f.inputId, f.errorId);
        }
      });
      if (isValid) {
        alert('Thank you! Your application has been received. We will contact you shortly.');
        admissionForm.reset();
        fields.forEach(function (f) { clearFieldError(f.inputId, f.errorId); });
      }
    });

    admissionForm.addEventListener('reset', function () {
      fields.forEach(function (f) { clearFieldError(f.inputId, f.errorId); });
    });
  }

  /* ============================================
     Contact Form
     ============================================ */
  function initContactForm() {
    if (!contactForm) return;

    var fields = [
      { inputId: 'contact-name', errorId: 'contact-name-error', validate: function (v) { return validateRequired(v, 2); } },
      { inputId: 'contact-email', errorId: 'contact-email-error', validate: validateEmail },
      { inputId: 'contact-subject', errorId: 'contact-subject-error', validate: function (v) { return validateRequired(v, 2); } },
      { inputId: 'contact-message', errorId: 'contact-message-error', validate: function (v) { return validateRequired(v, 10); } }
    ];

    fields.forEach(function (f) {
      var input = document.getElementById(f.inputId);
      if (input) {
        input.addEventListener('input', function () { clearFieldError(f.inputId, f.errorId); });
      }
    });

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var isValid = true;
      fields.forEach(function (f) {
        var input = document.getElementById(f.inputId);
        var value = input ? input.value : '';
        var msg = f.validate(value);
        if (msg) {
          showFieldError(f.inputId, f.errorId, msg);
          isValid = false;
        } else {
          clearFieldError(f.inputId, f.errorId);
        }
      });
      if (isValid) {
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
        fields.forEach(function (f) { clearFieldError(f.inputId, f.errorId); });
      }
    });

    contactForm.addEventListener('reset', function () {
      fields.forEach(function (f) { clearFieldError(f.inputId, f.errorId); });
    });
  }

  /* ============================================
     Smooth Scroll for # anchors
     ============================================ */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      var href = anchor.getAttribute('href');
      if (href === '#') return;
      var target = document.querySelector(href);
      if (target) {
        anchor.addEventListener('click', function (e) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    });
  }

  /* ============================================
     Initialize
     ============================================ */
  function init() {
    initHamburger();
    initHeaderScroll();
    setActiveNavLink();
    initAdmissionForm();
    initContactForm();
    initSmoothScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
