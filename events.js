/* =============================================================
   Episcopal Diocese of Central Philippines — Events & Calendar JS
   events.js  |  Dropdown Filtering Scheme · Reader Modal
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
     EVENTS DATABASE DATA
  ========================================================= */
  var eventsData = {
    "0": {
      id: "0",
      title: "Feast of St. James the Apostle & Diocesan Mid-Year Assembly",
      status: "Upcoming",
      statusClass: "ev-card__status-tag--upcoming",
      category: "Worship & Liturgy",
      tagClass: "ev-tag--red",
      month: "JUL",
      day: "25",
      year: "2026",
      monthCode: "2026-07",
      time: "9:00 AM – 1:00 PM",
      venue: "Cathedral of the Resurrection, Iloilo City",
      organizer: "Cathedral Vestry & Diocesan Council",
      description: [
        "The Episcopal Diocese of Central Philippines cordially invites all clergy, lay delegates, and parishioners to celebrate the Feast of St. James the Apostle and attend the 2026 Mid-Year Diocesan Progress Assembly.",
        "The day begins with a solemn Choral High Mass at 9:00 AM presided by the Diocesan Bishop, followed by the Mid-Year Ministry Progress Report presentation and fellowship lunch."
      ]
    },
    "13": {
      id: "13",
      title: "Feast of the Transfiguration & Diocesan Clergy Assembly",
      status: "Upcoming",
      statusClass: "ev-card__status-tag--upcoming",
      category: "Worship & Liturgy",
      tagClass: "ev-tag--red",
      month: "AUG",
      day: "06",
      year: "2026",
      monthCode: "2026-08",
      time: "9:00 AM – 2:00 PM",
      venue: "St. Mary's Episcopal Parish Chapel, Iloilo",
      organizer: "Office of the Bishop & Liturgical Commission",
      description: [
        "Festal Eucharist celebrating the Transfiguration of Our Lord, followed by pastoral updates from the Bishop and a theological lecture on parish renewal."
      ]
    },
    "9": {
      id: "9",
      title: "Annual Diocesan Youth Worship & Music Festival 2026",
      status: "Upcoming",
      statusClass: "ev-card__status-tag--upcoming",
      category: "Youth & Camps",
      tagClass: "ev-tag--blue",
      month: "AUG",
      day: "15",
      year: "2026",
      monthCode: "2026-08",
      time: "2:00 PM – 8:00 PM",
      venue: "Holy Trinity Parish Courtyard, Iloilo",
      organizer: "Diocesan Youth Fellowship",
      description: [
        "A vibrant gathering of youth praise teams, acoustic chorale ensembles, and campus fellowship ministries celebrating faith through song, testimony, and creative arts."
      ]
    },
    "14": {
      id: "14",
      title: "Episcopal Church Women (ECW) Triennial Assembly & Community Outreach",
      status: "Upcoming",
      statusClass: "ev-card__status-tag--upcoming",
      category: "Outreach & Service",
      tagClass: "ev-tag--green",
      month: "AUG",
      day: "28",
      year: "2026",
      monthCode: "2026-08",
      time: "8:30 AM – 4:00 PM",
      venue: "Cathedral Parish Hall & Grounds, Iloilo City",
      organizer: "Episcopal Church Women — EDCP Chapter",
      description: [
        "Annual gathering of parish women leaders featuring fellowship workshops, health awareness seminars, and community care package distribution."
      ]
    },
    "10": {
      id: "10",
      title: "Season of Creation Service & Green Ministry Tree Planting",
      status: "Upcoming",
      statusClass: "ev-card__status-tag--upcoming",
      category: "Outreach & Service",
      tagClass: "ev-tag--green",
      month: "SEP",
      day: "20",
      year: "2026",
      monthCode: "2026-09",
      time: "8:00 AM – 4:00 PM",
      venue: "St. Jude Parish & Watershed Reservation, Antique",
      organizer: "Commission on Environment & Care",
      description: [
        "Ecumenical prayer service for creation stewardship followed by a 1,000-tree mangrove and watershed planting drive organized by Episcopal Environmental Care."
      ]
    },
    "11": {
      id: "11",
      title: "Diocesan Confirmation Rite & Archdeaconry Choral Festival",
      status: "Upcoming",
      statusClass: "ev-card__status-tag--upcoming",
      category: "Conventions",
      tagClass: "ev-tag--red",
      month: "OCT",
      day: "18",
      year: "2026",
      monthCode: "2026-10",
      time: "10:00 AM – 2:00 PM",
      venue: "Cathedral Nave, Iloilo City",
      organizer: "Office of the Bishop & Music Commission",
      description: [
        "Solemn Eucharist with the laying on of hands for candidates from six archdeaconries, featuring united choral anthems and a reception for confirmands and families."
      ]
    },
    "12": {
      id: "12",
      title: "Independence Day Diocesan Thanksgiving Liturgy & Peace Service",
      status: "Archived",
      statusClass: "ev-card__status-tag--archived",
      category: "Worship & Liturgy",
      tagClass: "ev-tag--red",
      month: "JUN",
      day: "12",
      year: "2026",
      monthCode: "2026-06",
      time: "Jun 12, 2026 (Completed)",
      venue: "Cathedral of the Resurrection, Iloilo City",
      organizer: "Diocesan Ecumenical Council",
      description: [
        "RECAP: A solemn ecumenical Eucharist celebrating national heritage, civic peace, and community thanksgiving, attended by municipal leaders and diocesan clergy."
      ]
    },
    "1": {
      id: "1",
      title: "Solemn Festival Mass of the Nativity (Christmas Eve)",
      status: "Upcoming",
      statusClass: "ev-card__status-tag--upcoming",
      category: "Worship & Liturgy",
      tagClass: "ev-tag--red",
      month: "DEC",
      day: "24",
      year: "2025",
      monthCode: "2025-12",
      time: "10:30 PM – 12:30 AM",
      venue: "Cathedral of the Resurrection, Iloilo City",
      organizer: "Cathedral Parish Council",
      description: [
        "Festival Choral Eucharist celebrating the Nativity of our Lord Jesus Christ."
      ]
    },
    "2": {
      id: "2",
      title: "Annual Diocesan Epiphany Youth Discipleship Camp 2026",
      status: "Upcoming",
      statusClass: "ev-card__status-tag--upcoming",
      category: "Youth & Camps",
      tagClass: "ev-tag--blue",
      month: "JAN",
      day: "16",
      year: "2026",
      monthCode: "2026-01",
      time: "3-Day Residential Camp (Jan 16–18, 2026)",
      venue: "Camp Allen Diocesan Retreat Center",
      organizer: "Diocesan Youth Ministry",
      description: [
        "Annual Epiphany Youth Discipleship Camp for youth aged 14 to 25."
      ]
    },
    "3": {
      id: "3",
      title: "Diocesan Clergy Lenten Quiet Day and Pastoral Assembly",
      status: "Upcoming",
      statusClass: "ev-card__status-tag--upcoming",
      category: "Clergy & Formation",
      tagClass: "ev-tag--gold",
      month: "FEB",
      day: "20",
      year: "2026",
      monthCode: "2026-02",
      time: "8:00 AM – 4:30 PM",
      venue: "St. Augustine Retreat House, Iloilo",
      organizer: "Office of the Bishop",
      description: [
        "Spiritual renewal and pastoral fellowship for ordained clergy."
      ]
    },
    "4": {
      id: "4",
      title: "Post-Easter Community Health & Dental Mission",
      status: "Upcoming",
      statusClass: "ev-card__status-tag--upcoming",
      category: "Outreach & Service",
      tagClass: "ev-tag--green",
      month: "APR",
      day: "08",
      year: "2026",
      monthCode: "2026-04",
      time: "7:30 AM – 3:00 PM",
      venue: "Barangay Cabatuan Community Center, Iloilo",
      organizer: "Episcopal Community Services",
      description: [
        "Free medical and dental health mission for rural families."
      ]
    },
    "5": {
      id: "5",
      title: "45th Annual Diocesan Convention & Legislative Synod",
      status: "Archived",
      statusClass: "ev-card__status-tag--archived",
      category: "Conventions",
      tagClass: "ev-tag--red",
      month: "NOV",
      day: "14",
      year: "2025",
      monthCode: "2025-11",
      time: "Nov 14–16, 2025 (Completed)",
      venue: "Diocesan Center Auditorium, Iloilo City",
      organizer: "Diocesan Synod Secretariat",
      description: [
        "RECAP: 45th Annual Diocesan Convention."
      ]
    },
    "6": {
      id: "6",
      title: "Diocesan Festival of Dedication & Parish Anniversary",
      status: "Archived",
      statusClass: "ev-card__status-tag--archived",
      category: "Worship & Liturgy",
      tagClass: "ev-tag--red",
      month: "OCT",
      day: "25",
      year: "2025",
      monthCode: "2025-10",
      time: "Oct 25, 2025 (Completed)",
      venue: "St. Mary's Episcopal Parish",
      organizer: "St. Mary Parish Vestry",
      description: [
        "RECAP: Parish anniversary festival and Rite of Confirmation."
      ]
    },
    "7": {
      id: "7",
      title: "Annual Diocesan Youth Leadership Summit 2025",
      status: "Archived",
      statusClass: "ev-card__status-tag--archived",
      category: "Youth & Camps",
      tagClass: "ev-tag--blue",
      month: "AUG",
      day: "10",
      year: "2025",
      monthCode: "2025-08",
      time: "Aug 10–12, 2025 (Completed)",
      venue: "Holy Trinity Center, Iloilo",
      organizer: "Diocesan Youth Council",
      description: [
        "RECAP: Youth leadership development summit."
      ]
    },
    "8": {
      id: "8",
      title: "Typhoon Emergency Relief & Care Distribution",
      status: "Archived",
      statusClass: "ev-card__status-tag--archived",
      category: "Outreach & Service",
      tagClass: "ev-tag--green",
      month: "JUN",
      day: "02",
      year: "2025",
      monthCode: "2025-06",
      time: "Jun 02, 2025 (Completed)",
      venue: "Coastal Parishes, Antique",
      organizer: "Disaster Relief Taskforce",
      description: [
        "RECAP: Emergency disaster response operation."
      ]
    }
  };

  /* Month names map */
  var monthNames = {
    '2026-07': 'July 2026',
    '2026-08': 'August 2026',
    '2026-09': 'September 2026',
    '2026-10': 'October 2026',
    '2026-06': 'June 2026',
    '2026-04': 'April 2026',
    '2026-02': 'February 2026',
    '2026-01': 'January 2026',
    '2025-12': 'December 2025',
    '2025-11': 'November 2025',
    '2025-10': 'October 2025',
    '2025-08': 'August 2025',
    '2025-06': 'June 2025'
  };

  /* DOM Elements */
  var eventCards = Array.from(document.querySelectorAll('.ev-card'));
  var statusSelect = document.getElementById('statusSelect');
  var monthSelect = document.getElementById('monthSelect');
  var catSelect = document.getElementById('catSelect');
  var eventsSearchInput = document.getElementById('eventsSearchInput');
  var resetDropdownsBtn = document.getElementById('resetDropdownsBtn');

  var visibleEventsCountEl = document.getElementById('visibleEventsCount');
  var activeStatusLabel = document.getElementById('activeStatusLabel');
  var emptyState = document.getElementById('emptyState');

  /* =========================================================
     CORE FILTER LOGIC
  ========================================================= */
  /* =========================================================
     DYNAMIC REAL-TIME DATE CALCULATION
     Calculates today's date (new Date()) to determine:
     - Current Month Code & Name (e.g. 2026-07 "July 2026")
     - Next Month Code & Name (e.g. 2026-08 "August 2026")
  ========================================================= */
  var today = new Date();
  var currYear = today.getFullYear();
  var currMonthIdx = today.getMonth(); // 0..11

  function formatMonthCode(y, mIdx) {
    var d = new Date(y, mIdx, 1);
    var yStr = d.getFullYear();
    var mStr = (d.getMonth() + 1).toString().padStart(2, '0');
    return yStr + '-' + mStr;
  }

  function formatMonthName(y, mIdx) {
    var d = new Date(y, mIdx, 1);
    return d.toLocaleString('en-US', { month: 'long', year: 'numeric' });
  }

  var currentMonthCode = formatMonthCode(currYear, currMonthIdx);
  var nextMonthCode = formatMonthCode(currYear, currMonthIdx + 1);

  var currentMonthName = formatMonthName(currYear, currMonthIdx);
  var nextMonthName = formatMonthName(currYear, currMonthIdx + 1);

  /* Dynamically register month labels */
  monthNames[currentMonthCode] = currentMonthName + ' (Current Month)';
  monthNames[nextMonthCode] = nextMonthName + ' (Next Month)';

  /* Sync dropdown options dynamically on load */
  if (monthSelect) {
    var opts = monthSelect.options;
    if (opts.length > 1) {
      opts[1].value = currentMonthCode;
      opts[1].textContent = currentMonthName + ' (Current Month Only)';
    }
    if (opts.length > 2) {
      opts[2].value = nextMonthCode;
      opts[2].textContent = nextMonthName + ' (Next Month Only)';
    }
  }

  var currentMonthDivider = document.getElementById('currentMonthDivider');
  var nextMonthDivider = document.getElementById('nextMonthDivider');
  var currentMonthHeading = document.getElementById('currentMonthHeading');
  var nextMonthHeading = document.getElementById('nextMonthHeading');

  if (currentMonthHeading) currentMonthHeading.textContent = currentMonthName + ' Events';
  if (nextMonthHeading) nextMonthHeading.textContent = nextMonthName + ' Events';

  /* Month name lookup helper for search matching */
  var monthCodeToFullName = {
    '01': 'january jan', '02': 'february feb', '03': 'march mar', '04': 'april apr',
    '05': 'may', '06': 'june jun', '07': 'july jul', '08': 'august aug',
    '09': 'september sep', '10': 'october oct', '11': 'november nov', '12': 'december dec'
  };

  /* =========================================================
     CORE FILTER LOGIC
  ========================================================= */
  function applyDropdownFilters() {
    var statusVal = statusSelect ? statusSelect.value : 'upcoming';
    var monthVal = monthSelect ? monthSelect.value : 'all';
    var catVal = catSelect ? catSelect.value : 'all';
    var searchVal = eventsSearchInput ? eventsSearchInput.value.trim().toLowerCase() : '';

    var visibleCount = 0;
    var visibleCurrentMonthCount = 0;
    var visibleNextMonthCount = 0;

    eventCards.forEach(function (card) {
      var cardStatus = card.dataset.status;
      var cardMonth = card.dataset.month; // e.g. "2026-07"
      var cardCat = card.dataset.cat;
      
      // Build rich searchable text including full month name and year
      var mNum = cardMonth ? cardMonth.split('-')[1] : '';
      var mYear = cardMonth ? cardMonth.split('-')[0] : '';
      var monthNamesText = mNum && monthCodeToFullName[mNum] ? monthCodeToFullName[mNum] : '';
      
      var cardText = (card.textContent || '' + ' ' + cardMonth + ' ' + mYear + ' ' + monthNamesText).toLowerCase();

      // If user is searching by keyword, broaden search scope across all calendar dates/statuses
      var isSearching = searchVal.length > 0;

      // Status check
      var statusMatch = isSearching || (statusVal === 'all' || cardStatus === statusVal);

      // Month check: when not searching, restrict 'all' upcoming to Current & Next Month
      var monthMatch = false;
      if (isSearching) {
        monthMatch = true;
      } else if (monthVal === 'all') {
        if (statusVal === 'upcoming') {
          monthMatch = (cardMonth === currentMonthCode || cardMonth === nextMonthCode);
        } else {
          monthMatch = true;
        }
      } else {
        monthMatch = (cardMonth === monthVal);
      }

      // Category check
      var catMatch = (catVal === 'all' || cardCat === catVal);

      // Search check
      var searchMatch = !isSearching || cardText.indexOf(searchVal) !== -1;

      if (statusMatch && monthMatch && catMatch && searchMatch) {
        card.style.display = 'grid';
        card.classList.add('is-visible');
        visibleCount++;

        if (cardMonth === currentMonthCode) {
          visibleCurrentMonthCount++;
        } else if (cardMonth === nextMonthCode) {
          visibleNextMonthCount++;
        }
      } else {
        card.style.display = 'none';
      }
    });

    // Control visibility of Month Section Dividers
    var showDividers = (monthVal === 'all' || statusVal === 'upcoming');
    if (currentMonthDivider) {
      currentMonthDivider.style.display = (showDividers && visibleCurrentMonthCount > 0) ? 'flex' : 'none';
    }
    if (nextMonthDivider) {
      nextMonthDivider.style.display = (showDividers && visibleNextMonthCount > 0) ? 'flex' : 'none';
    }

    // Update count display
    if (visibleEventsCountEl) visibleEventsCountEl.textContent = visibleCount;

    // Update heading label
    if (activeStatusLabel) {
      if (monthVal !== 'all' && monthNames[monthVal]) {
        activeStatusLabel.textContent = monthNames[monthVal] + ' Diocesan Events';
      } else if (statusVal === 'upcoming') {
        activeStatusLabel.textContent = 'All Upcoming Diocesan Activities';
      } else if (statusVal === 'past') {
        activeStatusLabel.textContent = 'Archived Past Diocesan Events';
      } else {
        activeStatusLabel.textContent = 'All Diocesan Calendar Activities';
      }
    }

    // Toggle empty state
    if (emptyState) {
      emptyState.hidden = (visibleCount > 0);
    }
  }

  /* =========================================================
     EVENT LISTENERS FOR DROPDOWNS
  ========================================================= */
  if (statusSelect) statusSelect.addEventListener('change', applyDropdownFilters);

  if (monthSelect) {
    monthSelect.addEventListener('change', function () {
      var selectedM = monthSelect.value;
      if (selectedM === '2026-06' || selectedM === '2025-12' || selectedM === '2025-11' || selectedM === '2025-10' || selectedM === '2025-08' || selectedM === '2025-06') {
        if (statusSelect && statusSelect.value === 'upcoming') {
          statusSelect.value = 'past';
        }
      } else if (selectedM !== 'all') {
        if (statusSelect && statusSelect.value === 'past') {
          statusSelect.value = 'upcoming';
        }
      }
      applyDropdownFilters();
    });
  }

  if (catSelect) catSelect.addEventListener('change', applyDropdownFilters);

  if (eventsSearchInput) eventsSearchInput.addEventListener('input', applyDropdownFilters);

  // Reset Button Handler
  if (resetDropdownsBtn) {
    resetDropdownsBtn.addEventListener('click', function () {
      if (statusSelect) statusSelect.value = 'upcoming';
      if (monthSelect) monthSelect.value = 'all';
      if (catSelect) catSelect.value = 'all';
      if (eventsSearchInput) eventsSearchInput.value = '';
      applyDropdownFilters();
    });
  }

  /* Initial Filter Run on Load */
  applyDropdownFilters();

  /* =========================================================
     EVENT DETAIL READER MODAL
  ========================================================= */
  var modal = document.getElementById('eventModal');
  var modalBackdrop = document.getElementById('modalBackdrop');
  var modalCloseBtn = document.getElementById('modalCloseBtn');
  var modalDoneBtn = document.getElementById('modalDoneBtn');

  var modalTag = document.getElementById('modalTag');
  var modalStatusTag = document.getElementById('modalStatusTag');
  var modalTitle = document.getElementById('modalTitle');
  var modalMonth = document.getElementById('modalMonth');
  var modalDay = document.getElementById('modalDay');
  var modalTimeText = document.getElementById('modalTimeText');
  var modalVenueText = document.getElementById('modalVenueText');
  var modalOrganizerText = document.getElementById('modalOrganizerText');
  var modalBody = document.getElementById('modalBody');

  function openEventModal(eventId) {
    var data = eventsData[eventId];
    if (!data) return;

    if (modalTag) {
      modalTag.textContent = data.category;
      modalTag.className = 'ev-tag ' + (data.tagClass || 'ev-tag--red');
    }
    if (modalStatusTag) {
      modalStatusTag.textContent = data.status;
      modalStatusTag.className = 'ev-card__status-tag ' + (data.statusClass || '');
    }
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalMonth) modalMonth.textContent = data.month;
    if (modalDay) modalDay.textContent = data.day;
    if (modalTimeText) modalTimeText.textContent = data.year + ' • ' + data.time;
    if (modalVenueText) modalVenueText.textContent = data.venue;
    if (modalOrganizerText) modalOrganizerText.textContent = data.organizer;

    if (modalBody) {
      modalBody.innerHTML = (data.description || []).map(function (p) {
        return '<p>' + p + '</p>';
      }).join('');
    }

    if (modal) {
      modal.hidden = false;
      document.body.classList.add('ev-modal-open');
    }
  }

  function closeEventModal() {
    if (modal) {
      modal.hidden = true;
      document.body.classList.remove('ev-modal-open');
    }
  }

  // Card click handler
  eventCards.forEach(function (card) {
    card.addEventListener('click', function () {
      var eventId = card.dataset.id;
      openEventModal(eventId);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeEventModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener('click', closeEventModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeEventModal);

  document.addEventListener('keydown', function (e) {
    if (modal && !modal.hidden && e.key === 'Escape') {
      closeEventModal();
    }
  });

  /* =========================================================
     SCROLL ANIMATIONS (IntersectionObserver)
  ========================================================= */
  var animEls = document.querySelectorAll('.ev-animate');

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
