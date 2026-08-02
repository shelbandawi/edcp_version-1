/* =============================================================
   Episcopal Diocese of Central Philippines — Homepage JS
   index.js  |  Hero Slider · Modals · Scroll Animations
   ============================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* =========================================================
     FOOTER YEAR
  ========================================================= */
  var yearEl = document.getElementById('ecp-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* =========================================================
     HERO SLIDER
  ========================================================= */
  var slides    = document.querySelectorAll('.hp-hero__slide');
  var dots      = document.querySelectorAll('.hp-hero__dot');
  var prevBtn   = document.getElementById('heroPrev');
  var nextBtn   = document.getElementById('heroNext');
  var current   = 0;
  var total     = slides.length;
  var timer     = null;
  var INTERVAL  = 15000; // 15 seconds

  function goTo(index) {
    slides[current].classList.remove('hp-hero__slide--active');
    dots[current].classList.remove('hp-hero__dot--active');

    current = (index + total) % total;

    slides[current].classList.add('hp-hero__slide--active');
    dots[current].classList.add('hp-hero__dot--active');
  }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(function () { goTo(current + 1); }, INTERVAL);
  }

  function resetTimer() {
    clearInterval(timer);
    startTimer();
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      goTo(current - 1);
      resetTimer();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      goTo(current + 1);
      resetTimer();
    });
  }

  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      var idx = parseInt(dot.dataset.slide, 10);
      goTo(idx);
      resetTimer();
    });
  });

  // Keyboard support for slider
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft')  { goTo(current - 1); resetTimer(); }
    if (e.key === 'ArrowRight') { goTo(current + 1); resetTimer(); }
  });

  // Pause on hover
  var hero = document.querySelector('.hp-hero');
  if (hero) {
    hero.addEventListener('mouseenter', function () { clearInterval(timer); });
    hero.addEventListener('mouseleave', function () { startTimer(); });
  }

  // Touch / swipe support
  var touchStartX = 0;
  if (hero) {
    hero.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    hero.addEventListener('touchend', function (e) {
      var diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) { goTo(current + 1); } else { goTo(current - 1); }
        resetTimer();
      }
    }, { passive: true });
  }

  // Start auto-play
  startTimer();

  /* =========================================================
     NEWS MODAL DATA
  ========================================================= */
  var newsData = {
    1: {
      img:     'hero2.png',
      alt:     'Delegates at the 56th Diocesan Convention',
      badge:   'Diocese',
      date:    'July 10, 2025',
      title:   '56th Diocesan Convention Concludes with New Resolutions and Renewed Mission',
      content: '<p>The 56th Annual Convention of the Episcopal Diocese of Central Philippines convened at the Cathedral of the Resurrection, Iloilo City, with delegates from all jurisdictions in attendance. The gathering was marked by prayerful discernment, spirited debate, and a deep sense of shared mission.</p><p>Key resolutions passed during the Convention include the adoption of a new diocesan strategic plan for 2025–2030, increased funding for the clergy welfare fund, and the formal establishment of a creation care ministry. New Diocesan Standing Committee members were also elected by secret ballot.</p><p>The presiding bishop delivered the convention address, urging the Diocese to remain steadfast in its commitment to evangelism, service to the poor, and the nurturing of the next generation of church leaders. The convention closed with a festive Eucharist celebrated by the full episcopal clergy.</p>'
    },
    2: {
      img:     'hero4.png',
      alt:     'Youth participating in Generation Faith program',
      badge:   'Ministry',
      date:    'July 3, 2025',
      title:   'ECP Youth Ministry Launches "Generation Faith" Program Across All Jurisdictions',
      content: '<p>The Episcopal Diocese of Central Philippines officially launched "Generation Faith," a comprehensive youth ministry program designed to engage young Episcopalians between the ages of 13 and 25. The launch event was attended by over 300 youth delegates from across the Diocese\'s ten jurisdictions.</p><p>The program features four core pillars: discipleship formation, leadership development, community service, and inter-parish fellowship. Each jurisdiction will host monthly gatherings, with quarterly diocesan-wide retreats planned throughout the year.</p><p>Youth representatives expressed enthusiasm and gratitude, many citing a desire to be more deeply connected to the life of the Church. The Diocese has committed significant resources to ensure the program reaches even the most remote communities within its jurisdiction.</p>'
    },
    3: {
      img:     'hero1.png',
      alt:     'New church building in Capiz',
      badge:   'Milestone',
      date:    'June 22, 2025',
      title:   'New Church Building Consecrated in Capiz — A Testament to the Diocese\'s Growing Reach',
      content: '<p>A new church building was consecrated in Roxas City, Capiz, in a joyful ceremony presided over by the Diocesan Bishop. The new structure, built through the combined efforts of the local parish, diocesan support, and generous donations from within and outside the Philippines, now provides a permanent worship home for a congregation that has grown steadily over the past decade.</p><p>The consecration liturgy drew hundreds of faithful from across the Province of Capiz and neighboring areas, many of whom participated in the building project through financial contributions and volunteer labor. The building features a sanctuary that seats 300 worshippers, a fellowship hall, and a parish office.</p><p>This consecration marks the Diocese\'s continued commitment to planting and strengthening congregations across the entire region of Central Philippines, ensuring that no community is without access to Episcopal worship and pastoral care.</p>'
    }
  };

  /* =========================================================
     EVENT MODAL DATA
  ========================================================= */
  var eventData = {
    1: {
      img:     'hero3.png',
      alt:     'Annual Clergy Retreat 2025',
      title:   'Annual Clergy Retreat 2025',
      date:    'July 28–30, 2025',
      venue:   'Camp Evangelista, Iloilo',
      content: '<p>The Annual Clergy Retreat is a cherished tradition of the Episcopal Diocese of Central Philippines, providing a dedicated time for all ordained ministers to step away from the demands of parish life and enter into a season of spiritual renewal, theological reflection, and fraternal fellowship.</p><p>This year\'s retreat will be facilitated by a renowned retreat director and will focus on the theme <em>"Rooted in Christ, Sent to Serve."</em> Participants can expect morning and evening prayer, silent reflection periods, small group discussions, and plenary sessions.</p><p>All active and retired clergy of the Diocese are warmly invited. Registration is open through the Diocesan Office. Accommodation and meals are provided. For inquiries, please contact the Bishop\'s office.</p>'
    },
    2: {
      img:     'hero2.png',
      alt:     'Diocesan Youth Camp Ignite 2025',
      title:   'Diocesan Youth Camp: "Ignite 2025"',
      date:    'August 8–11, 2025',
      venue:   'Bacolod City, Negros Occidental',
      content: '<p>"Ignite 2025" is the Diocese\'s flagship youth gathering, bringing together young Episcopalians from across all jurisdictions for four transformative days of worship, learning, and community. Hosted this year in Bacolod City, the camp will feature inspiring speakers, dynamic worship sessions, creative arts workshops, and meaningful service opportunities.</p><p>Participants will have the opportunity to form deep connections with peers from different parishes, engage with their faith in innovative ways, and return home equipped and empowered to lead in their local congregations.</p><p>Registration is open to all confirmed youth ages 13–25. Limited slots are available. Please coordinate with your parish priest for registration details and financial assistance if needed.</p>'
    },
    3: {
      img:     'hero5.png',
      alt:     'Diocesan Harvest Thanksgiving Festival',
      title:   'Diocesan Harvest Thanksgiving Festival',
      date:    'August 15, 2025',
      venue:   'Cathedral of the Resurrection, Iloilo City',
      content: '<p>The Diocesan Harvest Thanksgiving Festival is an annual celebration of God\'s abundant blessings upon the Diocese and the communities it serves. The festival, held each year on or near the feast of the Assumption, brings together the entire diocesan family for a grand Eucharist, followed by a festive program of thanksgiving.</p><p>This year\'s celebration will feature a solemn high mass presided over by the Bishop, a thanksgiving procession, cultural presentations from the various jurisdictions, a harvest exhibit showcasing the ministries and programs of the Diocese, and a communal feast.</p><p>All parishes, missions, and congregations are encouraged to attend and bring an offering — whether of produce, goods, or financial gifts — as a sign of gratitude to God and solidarity with those in need. All are welcome.</p>'
    }
  };

  /* =========================================================
     MODAL OPEN/CLOSE HELPERS
  ========================================================= */
  var lastFocused = null;

  function openModal(modalEl) {
    lastFocused = document.activeElement;
    modalEl.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    // Focus close button
    var closeBtn = modalEl.querySelector('[class*="__close"]');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalEl) {
    modalEl.setAttribute('hidden', '');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  // Close on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var visibleModal = document.querySelector('.hp-modal:not([hidden])');
      if (visibleModal) closeModal(visibleModal);
    }
  });

  /* =========================================================
     NEWS MODAL
  ========================================================= */
  var newsModal    = document.getElementById('newsModal');
  var newsModalImg = document.getElementById('newsModalImg');
  var newsModalBdg = document.getElementById('newsModalBadge');
  var newsModalDt  = document.getElementById('newsModalDate');
  var newsModalTtl = document.getElementById('newsModalTitle');
  var newsModalCnt = document.getElementById('newsModalContent');
  var newsModalCls = document.getElementById('newsModalClose');
  var newsBkdrop   = document.getElementById('newsModalBackdrop');

  document.querySelectorAll('[data-open-news]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id   = btn.dataset.openNews;
      var data = newsData[id];
      if (!data || !newsModal) return;

      newsModalImg.src         = data.img;
      newsModalImg.alt         = data.alt;
      newsModalBdg.textContent = data.badge;
      newsModalDt.textContent  = data.date;
      newsModalTtl.textContent = data.title;
      newsModalCnt.innerHTML   = data.content;

      openModal(newsModal);
    });
  });

  if (newsModalCls) newsModalCls.addEventListener('click', function () { closeModal(newsModal); });
  if (newsBkdrop)   newsBkdrop.addEventListener('click', function () { closeModal(newsModal); });

  /* =========================================================
     EVENT MODAL
  ========================================================= */
  var evtModal    = document.getElementById('eventModal');
  var evtModalImg = document.getElementById('eventModalImg');
  var evtModalTtl = document.getElementById('eventModalTitle');
  var evtModalMta = document.getElementById('eventModalMeta');
  var evtModalCnt = document.getElementById('eventModalContent');
  var evtModalCls = document.getElementById('eventModalClose');
  var evtBkdrop   = document.getElementById('eventModalBackdrop');

  document.querySelectorAll('[data-open-event]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id   = btn.dataset.openEvent;
      var data = eventData[id];
      if (!data || !evtModal) return;

      evtModalImg.src        = data.img;
      evtModalImg.alt        = data.alt;
      evtModalTtl.textContent = data.title;
      evtModalMta.innerHTML  =
        '<div class="hp-modal__event-meta-row">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>' +
          '<span>' + data.date + '</span>' +
        '</div>' +
        '<div class="hp-modal__event-meta-row">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>' +
          '<span>' + data.venue + '</span>' +
        '</div>';
      evtModalCnt.innerHTML  = data.content;

      openModal(evtModal);
    });
  });

  if (evtModalCls) evtModalCls.addEventListener('click', function () { closeModal(evtModal); });
  if (evtBkdrop)   evtBkdrop.addEventListener('click', function () { closeModal(evtModal); });

  /* =========================================================
     SCROLL-IN ANIMATION (IntersectionObserver)
  ========================================================= */
  var animEls = document.querySelectorAll('.hp-animate');
  if ('IntersectionObserver' in window && animEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    animEls.forEach(function (el) { io.observe(el); });
  } else {
    // Fallback: show all
    animEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* =========================================================
     NAVBAR ACTIVE-LINK (sticky scroll awareness)
  ========================================================= */
  var nav = document.querySelector('.ecp-nav');
  if (nav) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 40) {
        nav.style.boxShadow = '0 2px 16px rgba(26, 15, 15, 0.12)';
      } else {
        nav.style.boxShadow = '0 1px 0 rgba(166, 25, 46, 0.08)';
      }
    }, { passive: true });
  }

});
