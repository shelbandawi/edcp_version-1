/* =============================================================
   Episcopal Diocese of Central Philippines — Photo Gallery JS
   gallery.js  |  Album filtering · Lightbox viewer · Animations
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
     GALLERY FILTERING & ALBUM NAVIGATION
  ========================================================= */
  var tabs = document.querySelectorAll('.gy-tab');
  var photoCards = Array.from(document.querySelectorAll('.gy-card'));
  var albumCards = document.querySelectorAll('.gy-album-card');
  var visibleCountEl = document.getElementById('visibleCount');
  var totalCountEl = document.getElementById('totalCount');
  var currentAlbumLabel = document.getElementById('currentAlbumLabel');
  var emptyState = document.getElementById('emptyState');
  var resetFilterBtn = document.getElementById('resetFilterBtn');

  if (totalCountEl) totalCountEl.textContent = photoCards.length;

  var currentFilter = 'all';
  var visiblePhotos = photoCards.slice(); // Copy of currently active filtered array

  function filterGallery(albumKey) {
    currentFilter = albumKey;

    // 1. Update Tab active states
    tabs.forEach(function (tab) {
      var isTarget = tab.dataset.album === albumKey;
      tab.classList.toggle('gy-tab--active', isTarget);
      tab.setAttribute('aria-selected', isTarget ? 'true' : 'false');
    });

    // 2. Filter photo cards
    visiblePhotos = [];
    photoCards.forEach(function (card) {
      var cardAlbum = card.dataset.album;
      var matches = (albumKey === 'all' || cardAlbum === albumKey);

      if (matches) {
        card.classList.remove('gy-card--hidden');
        card.classList.add('is-visible');
        visiblePhotos.push(card);
      } else {
        card.classList.add('gy-card--hidden');
      }
    });

    // 3. Update counter & label
    if (visibleCountEl) visibleCountEl.textContent = visiblePhotos.length;

    if (currentAlbumLabel) {
      var activeTab = document.querySelector('.gy-tab--active span');
      currentAlbumLabel.textContent = activeTab ? activeTab.textContent : 'Photographs';
    }

    // 4. Toggle empty state
    if (emptyState) {
      emptyState.hidden = (visiblePhotos.length > 0);
    }
  }

  // Attach tab click listeners
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var album = tab.dataset.album;
      filterGallery(album);
    });
  });

  // Attach album featured cards click listeners (clicking an album card filters & scrolls to grid)
  albumCards.forEach(function (card) {
    card.addEventListener('click', function () {
      var targetAlbum = card.dataset.targetAlbum;
      if (targetAlbum) {
        filterGallery(targetAlbum);
        var photosSection = document.getElementById('photosGridSection');
        if (photosSection) {
          var navH = nav ? nav.getBoundingClientRect().height : 78;
          var filterNavH = 60;
          var top = photosSection.getBoundingClientRect().top + window.pageYOffset - navH - filterNavH;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      }
    });
  });

  // Reset filter button inside empty state
  if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', function () {
      filterGallery('all');
    });
  }

  /* =========================================================
     LIGHTBOX MODAL VIEWER
  ========================================================= */
  var lightbox = document.getElementById('lightboxModal');
  var lightboxBackdrop = document.getElementById('lightboxBackdrop');
  var lightboxClose = document.getElementById('lightboxClose');
  var lightboxPrev = document.getElementById('lightboxPrev');
  var lightboxNext = document.getElementById('lightboxNext');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxTitle = document.getElementById('lightboxTitle');
  var lightboxTag = document.getElementById('lightboxTag');
  var lightboxMeta = document.getElementById('lightboxMeta');
  var lightboxCounter = document.getElementById('lightboxCounter');

  var currentLightboxIndex = 0;

  function openLightbox(index) {
    if (!visiblePhotos.length || index < 0 || index >= visiblePhotos.length) return;
    currentLightboxIndex = index;

    var activeCard = visiblePhotos[currentLightboxIndex];
    var img = activeCard.querySelector('.gy-card__img');
    var title = activeCard.querySelector('.gy-card__title');
    var tag = activeCard.querySelector('.gy-card__tag');
    var meta = activeCard.querySelector('.gy-card__meta');

    if (lightboxImg) {
      lightboxImg.src = img ? img.src : '';
      lightboxImg.alt = img ? img.alt : '';
    }
    if (lightboxTitle) lightboxTitle.textContent = title ? title.textContent : '';
    if (lightboxTag) lightboxTag.textContent = tag ? tag.textContent : '';
    if (lightboxMeta) lightboxMeta.textContent = meta ? meta.textContent : '';
    if (lightboxCounter) {
      lightboxCounter.textContent = 'Photograph ' + (currentLightboxIndex + 1) + ' of ' + visiblePhotos.length;
    }

    if (lightbox) {
      lightbox.hidden = false;
      document.body.classList.add('gy-modal-open');
    }
  }

  function closeLightbox() {
    if (lightbox) {
      lightbox.hidden = true;
      document.body.classList.remove('gy-modal-open');
    }
  }

  function showNextPhoto() {
    if (!visiblePhotos.length) return;
    var nextIndex = (currentLightboxIndex + 1) % visiblePhotos.length;
    openLightbox(nextIndex);
  }

  function showPrevPhoto() {
    if (!visiblePhotos.length) return;
    var prevIndex = (currentLightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length;
    openLightbox(prevIndex);
  }

  // Attach click listener to each photo card
  photoCards.forEach(function (card) {
    card.addEventListener('click', function (e) {
      e.preventDefault();
      var indexInVisible = visiblePhotos.indexOf(card);
      if (indexInVisible !== -1) {
        openLightbox(indexInVisible);
      }
    });
  });

  // Lightbox controls
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', function (e) { e.stopPropagation(); showNextPhoto(); });
  if (lightboxPrev) lightboxPrev.addEventListener('click', function (e) { e.stopPropagation(); showPrevPhoto(); });

  // Keyboard navigation for Lightbox
  document.addEventListener('keydown', function (e) {
    if (lightbox && !lightbox.hidden) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNextPhoto();
      if (e.key === 'ArrowLeft') showPrevPhoto();
    }
  });

  /* =========================================================
     SCROLL ANIMATIONS (IntersectionObserver)
  ========================================================= */
  var animEls = document.querySelectorAll('.gy-animate');

  if ('IntersectionObserver' in window && animEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    animEls.forEach(function (el) { observer.observe(el); });
  } else {
    animEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

});
