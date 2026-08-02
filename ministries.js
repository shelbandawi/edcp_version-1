/* =============================================================
   Episcopal Diocese of Central Philippines — Ministries Page
   ministries.js  |  Smooth Navigation · Active State · Animations
   ============================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* =========================================================
     FOOTER YEAR AUTOMATION
  ========================================================= */
  var yearEl = document.getElementById('ecp-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* =========================================================
     NAVBAR SCROLL SHADOW
  ========================================================= */
  var nav = document.querySelector('.ecp-nav');
  if (nav) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 40) {
        nav.style.boxShadow = '0 2px 16px rgba(26, 15, 15, 0.14)';
      } else {
        nav.style.boxShadow = '0 1px 0 rgba(166, 25, 46, 0.08)';
      }
    }, { passive: true });
  }

  /* =========================================================
     SMOOTH SCROLL FOR NAV LINKS & ACTIVE HIGHLIGHT
  ========================================================= */
  var navLinks = document.querySelectorAll('.min-nav-link');
  var sections = document.querySelectorAll('.min-section');

  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var targetId = link.getAttribute('href').substring(1);
      var targetSection = document.getElementById(targetId);

      if (targetSection) {
        var offsetTop = targetSection.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

  // Highlight active tab on scroll
  window.addEventListener('scroll', function () {
    var scrollPos = window.scrollY + 200;

    sections.forEach(function (sec) {
      var top = sec.offsetTop;
      var height = sec.offsetHeight;
      var id = sec.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (l) {
          l.classList.toggle('min-nav-link--active', l.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { passive: true });

  /* =========================================================
     SCROLL ANIMATIONS (IntersectionObserver)
  ========================================================= */
  var animEls = document.querySelectorAll('.min-animate');

  if ('IntersectionObserver' in window && animEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.10 });

    animEls.forEach(function (el) { observer.observe(el); });
  } else {
    animEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

});
