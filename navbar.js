document.addEventListener('DOMContentLoaded', function () {

  var toggle = document.querySelector('.ecp-toggle');
  var menu = document.querySelector('.ecp-menu');
  var dropdownItems = document.querySelectorAll('.ecp-menu__item--has-dropdown');

  // ---------- Mobile menu toggle ----------
  toggle.addEventListener('click', function () {
    var isOpen = menu.classList.toggle('is-open');
    toggle.classList.toggle('is-active', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

    if (!isOpen) {
      closeAllDropdowns();
    }
  });

  // ---------- Dropdown toggles (About Us / Announcements / Resources) ----------
  dropdownItems.forEach(function (item) {
    var button = item.querySelector('.ecp-menu__link--dropdown');

    button.addEventListener('click', function (e) {
      e.stopPropagation();
      var isCurrentlyOpen = item.classList.contains('is-open');

      closeAllDropdowns();

      if (!isCurrentlyOpen) {
        item.classList.add('is-open');
        button.setAttribute('aria-expanded', 'true');
      }
    });
  });

  function closeAllDropdowns() {
    dropdownItems.forEach(function (item) {
      item.classList.remove('is-open');
      item.querySelector('.ecp-menu__link--dropdown').setAttribute('aria-expanded', 'false');
    });
  }

  // ---------- Close dropdowns when clicking outside ----------
  document.addEventListener('click', function (e) {
    if (!menu.contains(e.target)) {
      closeAllDropdowns();
    }
  });

  // ---------- Close dropdowns / mobile menu on Escape ----------
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeAllDropdowns();
      if (menu.classList.contains('is-open')) {
        menu.classList.remove('is-open');
        toggle.classList.remove('is-active');
        toggle.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // ---------- Reset state on resize back to desktop ----------
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1200) {
      menu.classList.remove('is-open');
      toggle.classList.remove('is-active');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

});
