/* =============================================================
   Episcopal Diocese of Central Philippines — Bishop's Profile JS
   bishop.js  |  Timeline animations · Scroll effects · Navbar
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
     TIMELINE SCROLL-IN ANIMATION
     Each .bp-tl-animate fades up when it enters the viewport.
     Stagger delay is applied based on item index within view.
  ========================================================= */
  var tlItems = document.querySelectorAll('.bp-tl-animate');

  if ('IntersectionObserver' in window && tlItems.length) {
    var tlObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Small stagger based on index in NodeList
          var idx = Array.prototype.indexOf.call(tlItems, entry.target);
          var delay = (idx % 3) * 80; // max 160ms stagger within viewport batch
          setTimeout(function () {
            entry.target.classList.add('is-visible');
          }, delay);
          tlObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    tlItems.forEach(function (item) { tlObserver.observe(item); });
  } else {
    tlItems.forEach(function (item) { item.classList.add('is-visible'); });
  }

  /* =========================================================
     GENERAL SCROLL-IN (profile bio, message sections, etc.)
  ========================================================= */
  var animEls = document.querySelectorAll('.bp-animate');

  if ('IntersectionObserver' in window && animEls.length) {
    var genObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          genObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    animEls.forEach(function (el) { genObserver.observe(el); });
  } else {
    animEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* =========================================================
     SMOOTH SCROLL — "Read the Bishop's Message" sidebar link
     Offsets by navbar height so the heading isn't hidden
  ========================================================= */
  var msgLink = document.querySelector('a[href="#bishopsMessage"]');
  if (msgLink) {
    msgLink.addEventListener('click', function (e) {
      e.preventDefault();
      var target = document.getElementById('bishopsMessage');
      if (!target) return;
      var navHeight = nav ? nav.getBoundingClientRect().height : 78;
      var top = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  }

  /* =========================================================
     TIMELINE DOT HOVER TOOLTIP — show the year label
     on pointer-entry of each card as a visual accent
  ========================================================= */
  document.querySelectorAll('.bp-timeline__item').forEach(function (item) {
    var dot = item.querySelector('.bp-timeline__dot');
    var yearBadge = item.querySelector('.bp-timeline__year-badge');
    if (!dot || !yearBadge) return;

    item.addEventListener('mouseenter', function () {
      yearBadge.style.color = 'rgba(255,255,255,0.90)';
      yearBadge.style.fontWeight = '700';
    });

    item.addEventListener('mouseleave', function () {
      yearBadge.style.color = '';
      yearBadge.style.fontWeight = '';
    });
  });

  /* =========================================================
     ACTIVE NAV LINK — mark "About Us" as open & Bishop's
     Profile link as active so the user knows where they are
  ========================================================= */
  (function () {
    // The dropdown link is already marked .ecp-dropdown__link--active in HTML.
    // Visually highlight the "About Us" parent button in the navbar.
    var aboutBtn = null;
    document.querySelectorAll('.ecp-menu__link--dropdown').forEach(function (btn) {
      if (btn.textContent.trim().startsWith('About Us')) {
        aboutBtn = btn;
      }
    });
    if (aboutBtn) {
      aboutBtn.style.color = 'var(--ecp-red, #A6192E)';
      aboutBtn.style.background = 'var(--ecp-red-tint, #FBEEEF)';
    }
  }());

  /* =========================================================
     PARALLAX HERO — subtle depth on scroll
  ========================================================= */
  var heroBg = document.querySelector('.bp-hero__bg');
  if (heroBg && window.innerWidth > 768) {
    window.addEventListener('scroll', function () {
      var scrolled = window.pageYOffset;
      heroBg.style.transform = 'translateY(' + (scrolled * 0.30) + 'px)';
    }, { passive: true });
  }

});
