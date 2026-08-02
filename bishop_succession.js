/* =============================================================
   Episcopal Diocese of Central Philippines — Bishop Succession JS
   bishop_succession.js  |  Scroll animations · Counter · Navbar
   ============================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* =========================================================
     FOOTER YEAR
  ========================================================= */
  var yearEl = document.getElementById('ecp-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* =========================================================
     NAVBAR SCROLL SHADOW
  ========================================================= */
  var nav = document.querySelector('.ecp-nav');
  if (nav) {
    window.addEventListener('scroll', function () {
      nav.style.boxShadow = window.scrollY > 40
        ? '0 2px 16px rgba(26, 15, 15, 0.14)'
        : '0 1px 0 rgba(166, 25, 46, 0.08)';
    }, { passive: true });
  }

  /* =========================================================
     HERO PARALLAX — subtle depth on scroll
  ========================================================= */
  var heroBg = document.querySelector('.bs-hero__bg');
  if (heroBg && window.innerWidth > 768) {
    window.addEventListener('scroll', function () {
      heroBg.style.transform = 'translateY(' + (window.pageYOffset * 0.28) + 'px)';
    }, { passive: true });
  }

  /* =========================================================
     ANIMATED COUNTER — "Years in Office"
     Reads the installation year from the text in the meta block
     and computes years elapsed. Falls back to "—" gracefully.
  ========================================================= */
  var yearsEl = document.getElementById('yearsInOffice');
  if (yearsEl) {
    // Try to extract a 4-digit year from anywhere on the page
    // In real usage replace INSTALLATION_YEAR with actual year e.g. 2018
    var INSTALLATION_YEAR = 2018;
    var currentYear = new Date().getFullYear();
    var years = currentYear - INSTALLATION_YEAR;
    if (years > 0) {
      // Animate count up
      var start = 0;
      var duration = 1200;
      var startTime = null;

      function animateCount(timestamp) {
        if (!startTime) startTime = timestamp;
        var elapsed = timestamp - startTime;
        var progress = Math.min(elapsed / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        var current = Math.floor(eased * years);
        yearsEl.textContent = current + (progress < 1 ? '' : ' year' + (years !== 1 ? 's' : ''));
        if (progress < 1) requestAnimationFrame(animateCount);
      }

      // Only start when the element scrolls into view
      if ('IntersectionObserver' in window) {
        var counterObs = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              requestAnimationFrame(animateCount);
              counterObs.disconnect();
            }
          });
        }, { threshold: 0.5 });
        counterObs.observe(yearsEl);
      } else {
        yearsEl.textContent = years + ' year' + (years !== 1 ? 's' : '');
      }
    }
  }

  /* =========================================================
     CARD SCROLL-IN ANIMATION (IntersectionObserver)
  ========================================================= */
  var cards = document.querySelectorAll('.bs-card-animate');

  if ('IntersectionObserver' in window && cards.length) {
    var cardObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          cardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.10 });

    cards.forEach(function (card) { cardObserver.observe(card); });
  } else {
    cards.forEach(function (card) { card.classList.add('is-visible'); });
  }

  /* =========================================================
     HERO STAT COUNTER ANIMATION
     Animates the number in .bs-hero__stat-num on page load
  ========================================================= */
  var statNums = document.querySelectorAll('.bs-hero__stat-num[id]');
  statNums.forEach(function (el) {
    var target = parseInt(el.textContent, 10);
    if (isNaN(target)) return;
    el.textContent = '0';
    var duration = 1000;
    var startTime = null;

    function countUp(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(countUp);
    }

    // Slight delay for page load
    setTimeout(function () { requestAnimationFrame(countUp); }, 400);
  });

  /* =========================================================
     ACTIVE NAV — highlight "About Us" parent in navbar
  ========================================================= */
  document.querySelectorAll('.ecp-menu__link--dropdown').forEach(function (btn) {
    if (btn.textContent.trim().startsWith('About Us')) {
      btn.style.color = 'var(--ecp-red, #A6192E)';
      btn.style.background = 'var(--ecp-red-tint, #FBEEEF)';
    }
  });

  /* =========================================================
     CARD HOVER — subtle tilt effect
  ========================================================= */
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.bs-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var cx = rect.left + rect.width / 2;
        var cy = rect.top + rect.height / 2;
        var dx = (e.clientX - cx) / (rect.width / 2);
        var dy = (e.clientY - cy) / (rect.height / 2);
        card.style.transform = 'translateY(-6px) rotateX(' + (-dy * 3) + 'deg) rotateY(' + (dx * 3) + 'deg)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
        card.style.transition = 'transform 0.4s var(--bs-ease), box-shadow 0.25s, border-color 0.25s';
        setTimeout(function () { card.style.transition = ''; }, 400);
      });
    });
  }

  /* =========================================================
     BISHOP MODAL
  ========================================================= */
  var overlay     = document.getElementById('bishopModal');
  var modalPhoto  = document.getElementById('modalPhoto');
  var modalPlaceholder = document.getElementById('modalPhotoPlaceholder');
  var modalName   = document.getElementById('modalBishopName');
  var modalOrdinal= document.getElementById('modalOrdinalLabel');
  var modalYears  = document.getElementById('modalYears');
  var modalTenure = document.getElementById('modalTenure');
  var modalDesc   = document.getElementById('modalDesc');
  var modalClose  = document.getElementById('modalClose');

  function openModal(btn) {
    var photo   = btn.dataset.photo   || '';
    var name    = btn.dataset.name    || '';
    var ordinal = btn.dataset.ordinal || '';
    var years   = btn.dataset.years   || '';
    var tenure  = btn.dataset.tenure  || '';
    var desc    = btn.dataset.desc    || '';

    modalName.textContent    = name;
    modalOrdinal.textContent = ordinal;
    modalYears.textContent   = years;
    modalTenure.textContent  = tenure;
    modalDesc.textContent    = desc;

    if (photo) {
      modalPhoto.src = photo;
      modalPhoto.alt = name;
      modalPhoto.style.display = 'block';
      modalPlaceholder.style.display = 'none';
    } else {
      modalPhoto.src = '';
      modalPhoto.style.display = 'none';
      modalPlaceholder.style.display = '';
    }

    overlay.removeAttribute('hidden');
    requestAnimationFrame(function () {
      overlay.classList.add('is-open');
    });
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    overlay.addEventListener('transitionend', function handler() {
      overlay.setAttribute('hidden', '');
      overlay.removeEventListener('transitionend', handler);
    });
  }

  // Open on read more text link click
  document.querySelectorAll('.bs-card__read-more').forEach(function (btn) {
    btn.addEventListener('click', function () { openModal(btn); });
  });

  // Close on button / overlay click
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeModal();
    });
  }

  // Close on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay && overlay.classList.contains('is-open')) closeModal();
  });

});
