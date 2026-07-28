/**
 * NorthPeak Digital — main.js
 * Vanilla JS, no dependencies. Handles:
 *  1. Mobile navigation toggle
 *  2. FAQ accordion (accessible, single or multi-open)
 *  3. Contact form client-side validation + confetti success
 *  4. Scroll-reveal animations (IntersectionObserver)
 *  5. Animated stat counters
 *  6. Footer year
 *  7. Scroll progress bar
 *  8. Active nav link highlighting
 *  9. Dark mode toggle (persisted in localStorage)
 *  10. Hero cursor spotlight + 3D tilt on the peak card
 *  11. Magnetic hover effect on primary CTA buttons
 *  12. Testimonial carousel (arrows, dots, autoplay, swipe)
 *  13. Pricing one-time / retainer toggle
 *  14. Interactive growth calculator
 *  15. Lightweight canvas confetti burst
 */
(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Mobile navigation ---------- */
  var navToggle = document.getElementById('navToggle');
  var navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.focus();
      }
    });
  }

  /* ---------- 2. FAQ accordion ---------- */
  var accordion = document.getElementById('faqAccordion');
  if (accordion) {
    var triggers = accordion.querySelectorAll('.accordion-trigger');

    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var expanded = trigger.getAttribute('aria-expanded') === 'true';
        var panel = document.getElementById(trigger.getAttribute('aria-controls'));

        triggers.forEach(function (other) {
          if (other !== trigger) {
            other.setAttribute('aria-expanded', 'false');
            var otherPanel = document.getElementById(other.getAttribute('aria-controls'));
            if (otherPanel) otherPanel.hidden = true;
          }
        });

        trigger.setAttribute('aria-expanded', String(!expanded));
        if (panel) panel.hidden = expanded;
      });
    });
  }

  /* ---------- 3. Contact form validation ---------- */
  var form = document.getElementById('contactForm');
  if (form) {
    var fields = {
      name: { el: document.getElementById('name'), errorEl: document.getElementById('name-error'), required: true },
      email: { el: document.getElementById('email'), errorEl: document.getElementById('email-error'), required: true },
      phone: { el: document.getElementById('phone'), errorEl: document.getElementById('phone-error'), required: false },
      company: { el: document.getElementById('company'), errorEl: document.getElementById('company-error'), required: false },
      message: { el: document.getElementById('message'), errorEl: document.getElementById('message-error'), required: true }
    };
    var statusEl = document.getElementById('formStatus');

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var phonePattern = /^[+]?[\d\s().-]{7,20}$/;

    function setError(field, message) {
      field.el.setAttribute('aria-invalid', message ? 'true' : 'false');
      field.errorEl.textContent = message || '';
    }

    function validateField(key) {
      var field = fields[key];
      var value = field.el.value.trim();

      if (field.required && value === '') {
        setError(field, 'This field is required.');
        return false;
      }

      if (key === 'email' && value !== '' && !emailPattern.test(value)) {
        setError(field, 'Enter a valid email address, e.g. name@company.com.');
        return false;
      }

      if (key === 'phone' && value !== '' && !phonePattern.test(value)) {
        setError(field, 'Enter a valid phone number.');
        return false;
      }

      if (key === 'name' && value !== '' && value.length < 2) {
        setError(field, 'Name looks too short.');
        return false;
      }

      if (key === 'message' && value !== '' && value.length < 10) {
        setError(field, 'Tell us a little more (10+ characters).');
        return false;
      }

      setError(field, '');
      return true;
    }

    Object.keys(fields).forEach(function (key) {
      fields[key].el.addEventListener('blur', function () {
        validateField(key);
      });
      fields[key].el.addEventListener('input', function () {
        if (fields[key].el.getAttribute('aria-invalid') === 'true') {
          validateField(key);
        }
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var allValid = true;
      Object.keys(fields).forEach(function (key) {
        var valid = validateField(key);
        if (!valid) allValid = false;
      });

      if (!allValid) {
        statusEl.textContent = 'Please fix the highlighted fields and try again.';
        statusEl.className = 'form-status error';
        var firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // No backend wired up in this deliverable — replace with a fetch()
      // call to your form endpoint (Formspree, Netlify Forms, custom API, etc).
      statusEl.textContent = 'Thanks! Your message has been received — we\'ll reply within one business day.';
      statusEl.className = 'form-status success';
      form.classList.add('is-success');
      setTimeout(function () { form.classList.remove('is-success'); }, 500);
      fireConfetti();
      form.reset();
      Object.keys(fields).forEach(function (key) { setError(fields[key], ''); });
    });
  }

  /* ---------- 4. Scroll-reveal animations ---------- */
  var revealTargets = document.querySelectorAll(
    '.service-card, .testimonial-card, .pricing-card, .stat-item, .why-list li, .section-head'
  );

  if (revealTargets.length) {
    revealTargets.forEach(function (el) { el.classList.add('reveal'); });

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
      );
      revealTargets.forEach(function (el) { observer.observe(el); });
    }
  }

  /* ---------- 5. Animated stat counters ---------- */
  var statItems = document.querySelectorAll('.stat-item[data-target]');

  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-target'), 10) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var valueEl = el.querySelector('.stat-value');
    if (!valueEl) return;

    if (prefersReducedMotion) {
      valueEl.textContent = target + suffix;
      return;
    }

    var duration = 1400;
    var startTime = null;

    function step(timestamp) {
      if (startTime === null) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.round(eased * target);
      valueEl.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if (statItems.length) {
    if (!('IntersectionObserver' in window)) {
      statItems.forEach(animateCount);
    } else {
      var statObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateCount(entry.target);
              statObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      statItems.forEach(function (el) { statObserver.observe(el); });
    }
  }

  /* ---------- 6. Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- 7. Scroll progress bar ---------- */
  var progressBar = document.getElementById('scrollProgress');
  function updateProgressBar() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';
  }
  if (progressBar) {
    document.addEventListener('scroll', updateProgressBar, { passive: true });
    updateProgressBar();
  }

  /* ---------- 8. Active nav link highlighting ---------- */
  var navAnchorLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  var trackedSections = [];
  navAnchorLinks.forEach(function (link) {
    var id = link.getAttribute('href').slice(1);
    var section = document.getElementById(id);
    if (section) trackedSections.push({ link: link, section: section });
  });

  if (trackedSections.length && 'IntersectionObserver' in window) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var match = trackedSections.find(function (t) { return t.section === entry.target; });
          if (!match) return;
          if (entry.isIntersecting) {
            trackedSections.forEach(function (t) { t.link.classList.remove('is-active'); });
            match.link.classList.add('is-active');
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    trackedSections.forEach(function (t) { navObserver.observe(t.section); });
  }

  /* ---------- 9. Dark mode toggle ---------- */
  var themeToggle = document.getElementById('themeToggle');
  var THEME_KEY = 'northpeak-theme';

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeToggle) themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
  }

  (function initTheme() {
    var stored = null;
    try { stored = localStorage.getItem(THEME_KEY); } catch (err) { /* storage unavailable, ignore */ }
    if (stored === 'dark' || stored === 'light') {
      applyTheme(stored);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      applyTheme('dark');
    }
  })();

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (err) { /* storage unavailable, ignore */ }
    });
  }

  /* ---------- 10. Hero cursor spotlight + 3D tilt ---------- */
  var heroSection = document.getElementById('top');
  var heroSpotlight = document.getElementById('heroSpotlight');
  var peakCard = document.getElementById('peakCard');

  if (heroSection && !prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
    heroSection.addEventListener('mousemove', function (e) {
      var rect = heroSection.getBoundingClientRect();
      var xPct = ((e.clientX - rect.left) / rect.width) * 100;
      var yPct = ((e.clientY - rect.top) / rect.height) * 100;
      if (heroSpotlight) {
        heroSection.style.setProperty('--spot-x', xPct + '%');
        heroSection.style.setProperty('--spot-y', yPct + '%');
      }

      if (peakCard) {
        var cardRect = peakCard.getBoundingClientRect();
        var cardX = (e.clientX - cardRect.left) / cardRect.width - 0.5;
        var cardY = (e.clientY - cardRect.top) / cardRect.height - 0.5;
        var maxTilt = 10;
        var rotateY = cardX * maxTilt * 2;
        var rotateX = cardY * -maxTilt * 2;
        peakCard.style.transform =
          'rotate(1.2deg) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg)';
      }
    });

    heroSection.addEventListener('mouseleave', function () {
      if (peakCard) peakCard.style.transform = 'rotate(1.2deg) rotateX(0deg) rotateY(0deg)';
    });
  }

  /* ---------- 11. Magnetic hover effect on primary CTAs ---------- */
  var magneticButtons = document.querySelectorAll('[data-magnetic]');
  if (!prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
    magneticButtons.forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var rect = btn.getBoundingClientRect();
        var x = e.clientX - rect.left - rect.width / 2;
        var y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = 'translate(' + (x * 0.25).toFixed(1) + 'px, ' + (y * 0.35).toFixed(1) + 'px)';
      });
      btn.addEventListener('mouseleave', function () {
        btn.style.transform = 'translate(0, 0)';
      });
    });
  }

  /* ---------- 12. Testimonial carousel ---------- */
  var track = document.getElementById('testimonialTrack');
  if (track) {
    var slides = track.querySelectorAll('.testimonial-card');
    var dots = document.querySelectorAll('#carouselDots .carousel-dot');
    var prevBtn = document.getElementById('carouselPrev');
    var nextBtn = document.getElementById('carouselNext');
    var carouselRoot = document.getElementById('testimonialCarousel');
    var current = 0;
    var autoplayId = null;

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = 'translateX(-' + current * 100 + '%)';
      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === current);
        dot.setAttribute('aria-selected', String(i === current));
      });
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    if (nextBtn) nextBtn.addEventListener('click', function () { next(); restartAutoplay(); });
    if (prevBtn) prevBtn.addEventListener('click', function () { prev(); restartAutoplay(); });
    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () { goTo(i); restartAutoplay(); });
    });

    function startAutoplay() {
      if (prefersReducedMotion) return;
      autoplayId = setInterval(next, 6000);
    }
    function stopAutoplay() { if (autoplayId) clearInterval(autoplayId); }
    function restartAutoplay() { stopAutoplay(); startAutoplay(); }

    if (carouselRoot) {
      carouselRoot.addEventListener('mouseenter', stopAutoplay);
      carouselRoot.addEventListener('mouseleave', startAutoplay);
      carouselRoot.addEventListener('focusin', stopAutoplay);
      carouselRoot.addEventListener('focusout', startAutoplay);

      // Basic touch swipe support
      var touchStartX = null;
      carouselRoot.addEventListener('touchstart', function (e) {
        touchStartX = e.touches[0].clientX;
        stopAutoplay();
      }, { passive: true });
      carouselRoot.addEventListener('touchend', function (e) {
        if (touchStartX === null) return;
        var deltaX = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(deltaX) > 40) { deltaX < 0 ? next() : prev(); }
        touchStartX = null;
        startAutoplay();
      });
    }

    goTo(0);
    startAutoplay();
  }

  /* ---------- 13. Pricing one-time / retainer toggle ---------- */
  var pricingSwitch = document.getElementById('pricingSwitch');
  if (pricingSwitch) {
    var labelOneTime = document.getElementById('labelOneTime');
    var labelRetainer = document.getElementById('labelRetainer');
    var priceAmounts = document.querySelectorAll('.price-amount');
    var priceTerms = document.querySelectorAll('.price-term');

    pricingSwitch.addEventListener('click', function () {
      var isRetainer = pricingSwitch.getAttribute('aria-checked') === 'true';
      var next = !isRetainer;
      pricingSwitch.setAttribute('aria-checked', String(next));
      labelOneTime.classList.toggle('is-active', !next);
      labelRetainer.classList.toggle('is-active', next);

      priceAmounts.forEach(function (el) {
        el.classList.add('is-swapping');
        setTimeout(function () {
          el.textContent = next ? el.getAttribute('data-retainer') : el.getAttribute('data-onetime');
          el.classList.remove('is-swapping');
        }, 160);
      });
      priceTerms.forEach(function (el) {
        setTimeout(function () {
          el.textContent = next ? el.getAttribute('data-retainer') : el.getAttribute('data-onetime');
        }, 160);
      });
    });
  }

  /* ---------- 14. Interactive growth calculator ---------- */
  var calcVisitors = document.getElementById('calcVisitors');
  if (calcVisitors) {
    var calcConversion = document.getElementById('calcConversion');
    var calcDealValue = document.getElementById('calcDealValue');
    var calcUplift = document.getElementById('calcUplift');

    var visitorsValueEl = document.getElementById('visitorsValue');
    var conversionValueEl = document.getElementById('conversionValue');
    var dealValueValueEl = document.getElementById('dealValueValue');
    var upliftValueEl = document.getElementById('upliftValue');

    var currentConvEl = document.getElementById('calcCurrentConv');
    var projectedConvEl = document.getElementById('calcProjectedConv');
    var extraRevenueEl = document.getElementById('calcExtraRevenue');

    function formatNumber(n) {
      return Math.round(n).toLocaleString('en-US');
    }
    function formatCurrency(n) {
      return '$' + Math.round(n).toLocaleString('en-US');
    }

    function recalcGrowth() {
      var visitors = parseFloat(calcVisitors.value);
      var conversionPct = parseFloat(calcConversion.value);
      var dealValue = parseFloat(calcDealValue.value);
      var upliftPct = parseFloat(calcUplift.value);

      visitorsValueEl.textContent = formatNumber(visitors);
      conversionValueEl.textContent = conversionPct.toFixed(1) + '%';
      dealValueValueEl.textContent = formatNumber(dealValue);
      upliftValueEl.textContent = upliftPct + '%';

      var currentConversions = visitors * (conversionPct / 100);
      var projectedConversions = currentConversions * (1 + upliftPct / 100);
      var extraConversions = projectedConversions - currentConversions;
      var extraRevenue = extraConversions * dealValue;

      currentConvEl.textContent = formatNumber(currentConversions);
      projectedConvEl.textContent = formatNumber(projectedConversions);
      extraRevenueEl.textContent = formatCurrency(extraRevenue) + ' / mo';
    }

    [calcVisitors, calcConversion, calcDealValue, calcUplift].forEach(function (input) {
      input.addEventListener('input', recalcGrowth);
    });
    recalcGrowth();
  }

  /* ---------- 15. Lightweight canvas confetti ---------- */
  var confettiCanvas = document.getElementById('confettiCanvas');
  function fireConfetti() {
    if (!confettiCanvas || prefersReducedMotion) return;
    var ctx = confettiCanvas.getContext('2d');
    var dpr = window.devicePixelRatio || 1;
    confettiCanvas.width = window.innerWidth * dpr;
    confettiCanvas.height = window.innerHeight * dpr;
    confettiCanvas.style.width = window.innerWidth + 'px';
    confettiCanvas.style.height = window.innerHeight + 'px';
    ctx.scale(dpr, dpr);

    var colors = ['#2563EB', '#38BDF8', '#0F172A', '#16A34A', '#FBBF24'];
    var particles = [];
    var count = 90;
    var originX = window.innerWidth / 2;
    var originY = window.innerHeight * 0.35;

    for (var i = 0; i < count; i++) {
      var angle = Math.random() * Math.PI * 2;
      var speed = 3 + Math.random() * 6;
      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        size: 4 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - 0.5) * 0.3,
        life: 0
      });
    }

    var maxLife = 90;
    function frame() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      var alive = false;

      particles.forEach(function (p) {
        p.life++;
        if (p.life > maxLife) return;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.18; // gravity
        p.rotation += p.rotationSpeed;

        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - p.life / maxLife);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      });

      if (alive) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    }
    requestAnimationFrame(frame);
  }

  /* ---------- 16. Back-to-top button ---------- */
  var backToTop = document.getElementById('backToTop');
  if (backToTop) {
    var scrollThreshold = 400;
    function handleBackToTopScroll() {
      if (window.scrollY > scrollThreshold) {
        backToTop.classList.add('is-visible');
      } else {
        backToTop.classList.remove('is-visible');
      }
    }
    document.addEventListener('scroll', handleBackToTopScroll, { passive: true });
    handleBackToTopScroll();
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- 17. Button ripple click effect ---------- */
  var allButtons = document.querySelectorAll('.btn');
  allButtons.forEach(function (btn) {
    btn.classList.add('btn-ripple');
    btn.addEventListener('click', function (e) {
      var rect = btn.getBoundingClientRect();
      var ripple = document.createElement('span');
      ripple.className = 'ripple-effect';
      var size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(ripple);
      setTimeout(function () { ripple.remove(); }, 500);
    });
  });

  /* ---------- 18. Anchor link smooth scroll with header offset ---------- */
  var allAnchorLinks = document.querySelectorAll('a[href^="#"]');
  allAnchorLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href');
      if (href === '#') return;
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      var headerHeight = document.querySelector('.site-header').offsetHeight || 72;
      var targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
      window.scrollTo({ top: targetTop, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  /* ---------- 19. Email copy to clipboard ---------- */
  var emailEl = document.querySelector('.contact-info li:first-child span');
  if (emailEl && navigator.clipboard) {
    emailEl.classList.add('copy-tooltip');
    emailEl.setAttribute('role', 'button');
    emailEl.setAttribute('tabindex', '0');
    emailEl.addEventListener('click', function () {
      var email = emailEl.textContent.trim();
      navigator.clipboard.writeText(email).then(function () {
        emailEl.classList.add('is-copied');
        setTimeout(function () { emailEl.classList.remove('is-copied'); }, 2000);
      });
    });
    emailEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        emailEl.click();
      }
    });
  }

  /* ---------- 20. Dark theme style patch for back-to-top ---------- */
  var darkThemePatch = document.createElement('style');
  darkThemePatch.textContent = ':root[data-theme="dark"] .back-to-top { box-shadow: 0 8px 24px -4px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(56,189,248,0.12); }';
  document.head.appendChild(darkThemePatch);

})();
