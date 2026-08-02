/* =============================================================
   Episcopal Diocese of Central Philippines — Vision & Mission JS
   vision_mission.js  |  Scroll animations · Navbar · Parallax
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
     HERO PARALLAX
  ========================================================= */
  var heroBg = document.querySelector('.vm-hero__bg');
  if (heroBg && window.innerWidth > 768) {
    window.addEventListener('scroll', function () {
      heroBg.style.transform = 'translateY(' + (window.pageYOffset * 0.28) + 'px)';
    }, { passive: true });
  }

  /* =========================================================
     ACTIVE NAV HIGHLIGHT
  ========================================================= */
  document.querySelectorAll('.ecp-menu__link--dropdown').forEach(function (btn) {
    if (btn.textContent.trim().startsWith('About Us')) {
      btn.style.color = 'var(--ecp-red, #A6192E)';
      btn.style.background = 'var(--ecp-red-tint, #FBEEEF)';
    }
  });

  /* =========================================================
     SCROLL-IN ANIMATION (IntersectionObserver)
     Handles .vm-animate elements with cascading stagger
     within groups of siblings.
  ========================================================= */
  var animEls = document.querySelectorAll('.vm-animate');

  if ('IntersectionObserver' in window && animEls.length) {
    // Group siblings so each row staggers independently
    var groups = {};
    animEls.forEach(function (el) {
      var parent = el.parentElement;
      if (!parent) return;
      var key = parent.dataset.animGroup || (parent.dataset.animGroup = 'g' + Math.random());
      if (!groups[key]) groups[key] = [];
      groups[key].push(el);
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var parent = el.parentElement;
        var siblings = parent ? Array.from(parent.querySelectorAll('.vm-animate:not(.is-visible)')) : [el];
        var idx = siblings.indexOf(el);
        var delay = Math.max(0, idx) * 90;
        setTimeout(function () { el.classList.add('is-visible'); }, delay);
        observer.unobserve(el);
      });
    }, { threshold: 0.12 });

    animEls.forEach(function (el) { observer.observe(el); });
  } else {
    animEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* =========================================================
     ACTIVE PILL — highlight the nav pill corresponding to
     the visible section using IntersectionObserver
  ========================================================= */
  var pills = document.querySelectorAll('.vm-pill');
  var sections = [];

  pills.forEach(function (pill) {
    var href = pill.getAttribute('href');
    if (href && href.startsWith('#')) {
      var section = document.querySelector(href);
      if (section) sections.push({ pill: pill, section: section });
    }
  });

  if (sections.length && 'IntersectionObserver' in window) {
    var sectionMap = new Map();
    sections.forEach(function (s) { sectionMap.set(s.section, s.pill); });

    var pillObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var pill = sectionMap.get(entry.target);
        if (!pill) return;
        if (entry.isIntersecting) {
          pills.forEach(function (p) {
            p.style.background = '';
            p.style.color = '';
            p.style.borderColor = '';
          });
          pill.style.background = 'rgba(200,151,42,0.22)';
          pill.style.color = '#C8972A';
          pill.style.borderColor = 'rgba(200,151,42,0.50)';
        }
      });
    }, { threshold: 0.35 });

    sections.forEach(function (s) { pillObserver.observe(s.section); });
  }

  /* =========================================================
     SMOOTH SCROLL — pill anchor navigation with navbar offset
  ========================================================= */
  document.querySelectorAll('.vm-pill').forEach(function (pill) {
    pill.addEventListener('click', function (e) {
      var href = pill.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      var navH = nav ? nav.getBoundingClientRect().height : 78;
      var top = target.getBoundingClientRect().top + window.pageYOffset - navH - 16;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* =========================================================
     VALUE CARD — subtle tilt on mouse move
  ========================================================= */
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.vm-value-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var dx = (e.clientX - rect.left - rect.width  / 2) / (rect.width  / 2);
        var dy = (e.clientY - rect.top  - rect.height / 2) / (rect.height / 2);
        card.style.transform = 'translateY(-5px) rotateX(' + (-dy * 3.5) + 'deg) rotateY(' + (dx * 3.5) + 'deg)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transition = 'transform 0.4s var(--vm-ease), box-shadow 0.24s, border-color 0.24s';
        card.style.transform  = '';
        setTimeout(function () { card.style.transition = ''; }, 400);
      });
    });
  }

  /* =========================================================
     PILLAR ROW — expand/collapse the bullet points on mobile
     On desktop the points are always visible; on mobile a
     click on the pillar row reveals them with a slide-down.
  ========================================================= */
  if (window.innerWidth < 768) {
    document.querySelectorAll('.vm-pillar').forEach(function (pillar) {
      var points = pillar.querySelector('.vm-pillar__points');
      var title  = pillar.querySelector('.vm-pillar__title');
      if (!points || !title) return;

      // Start collapsed
      points.style.maxHeight  = '0';
      points.style.overflow   = 'hidden';
      points.style.transition = 'max-height 0.35s ease';
      points.style.marginTop  = '0';

      title.style.cursor = 'pointer';
      title.setAttribute('role', 'button');
      title.setAttribute('aria-expanded', 'false');

      title.addEventListener('click', function () {
        var isOpen = title.getAttribute('aria-expanded') === 'true';
        if (isOpen) {
          points.style.maxHeight = '0';
          title.setAttribute('aria-expanded', 'false');
        } else {
          points.style.maxHeight = points.scrollHeight + 'px';
          points.style.marginTop = '10px';
          title.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

});
