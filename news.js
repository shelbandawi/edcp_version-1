/* =============================================================
   Episcopal Diocese of Central Philippines — News & Statements JS
   news.js  |  Filtering · Search · Article Modal · Animations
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
     NEWS ARTICLE DATA DATABASE
  ========================================================= */
  var articlesData = {
    "1": {
      id: "1",
      title: "45th Annual Diocesan Convention Convenes with Focus on Mission and Community Renewal",
      category: "Diocesan News",
      tagClass: "nw-tag--red",
      date: "Nov 14, 2025",
      year: "2025",
      monthNum: "11",
      readTime: "5 min read",
      author: "Office of Diocesan Communications",
      img: "gallery_convention.png",
      content: [
        "The 45th Annual Diocesan Convention of the Episcopal Diocese of Central Philippines convened with delegates, clergy, and parish lay representatives gathering at the Diocesan Center Auditorium for three days of worship, synodical deliberation, and vision sharing.",
        "Opening with a solemn Celebration of the Holy Eucharist, the Convention focused on the theme 'Rooted in Faith, Courageous in Mission.' The Diocesan Bishop delivered the Opening Charge, highlighting the Diocese's growth over the past year and outlining strategic priorities for parish development, youth engagement, and community outreach.",
        "Key actions approved during the legislative sessions included the adoption of the 2026 Diocesan Budget, approval of new mission station canons, and elections to the Standing Committee and Diocesan Executive Council.",
        "<blockquote>'Our calling as a Diocese is to reflect the light of Christ in every community we serve — not with timid hearts, but with bold, active love for our neighbours.' — The Rt. Rev. Diocesan Bishop</blockquote>",
        "The Convention concluded with a Commissioning Eucharist, sending delegates back to their respective parishes and missions equipped to carry forward the shared mission of the Diocese across Central Philippines."
      ]
    },
    "2": {
      id: "2",
      title: "Bishop's Advent Pastoral Letter: Walking in Hope and Light",
      category: "Pastoral Letter",
      tagClass: "nw-tag--gold",
      date: "Dec 01, 2025",
      year: "2025",
      monthNum: "12",
      readTime: "4 min read",
      author: "Office of the Bishop",
      img: "bishop.png",
      content: [
        "To the Clergy, Religious, and Faithful Laity of the Episcopal Diocese of Central Philippines:",
        "Grace to you and peace from God our Father and the Lord Jesus Christ.",
        "As we enter the holy season of Advent, we are invited once again into a posture of expectant waiting and spiritual renewal. In a world often darkened by conflict, hardship, and anxiety, Advent reminds us that the True Light has come into the world, and the darkness cannot overcome it.",
        "I write to you today to encourage every parishioner, family, and congregation across our Diocese to embrace three spiritual disciplines this Advent: joyful prayer, generous hospitality, and quiet reflection on God's Holy Word.",
        "<blockquote>'Advent is not a passive waiting, but an active preparation of our hearts to receive the Prince of Peace.'</blockquote>",
        "May this holy season draw us closer to one another and to our Saviour. I assure you of my continued prayers for you all as we prepare to celebrate the Nativity of our Lord."
      ]
    },
    "3": {
      id: "3",
      title: "Diocesan Medical Mission Reaches Over 500 Families in Remote Parishes",
      category: "Outreach & Service",
      tagClass: "nw-tag--green",
      date: "Oct 18, 2025",
      year: "2025",
      monthNum: "10",
      readTime: "3 min read",
      author: "Episcopal Community Services",
      img: "gallery_outreach.png",
      content: [
        "The Episcopal Community Services Commission, in collaboration with volunteer doctors, nurses, and lay volunteers, successfully conducted a comprehensive medical mission serving over 500 families in remote rural barangays.",
        "The day-long outreach provided free general health consultations, pediatric check-ups, dental services, vision screenings, and essential prescription medications to residents who lack regular access to healthcare facilities.",
        "In addition to medical care, volunteer teams distributed food care packages, hygiene kits, and devotional materials to attended families.",
        "<blockquote>'Serving our brothers and sisters in their time of physical need is at the very core of our Gospel mission.'</blockquote>",
        "Organizers expressed heartfelt gratitude to all donors, medical practitioners, and parish volunteers whose selfless dedication made the outreach mission a profound success."
      ]
    },
    "4": {
      id: "4",
      title: "Diocese Celebrates Festival of Choral Music and Sacred Liturgy",
      category: "Diocesan News",
      tagClass: "nw-tag--red",
      date: "Sep 28, 2025",
      year: "2025",
      monthNum: "09",
      readTime: "4 min read",
      author: "Diocesan Music Commission",
      img: "gallery_worship.png",
      content: [
        "Choirs and sacred music ensembles representing six archdeaconries gathered at the Cathedral for the Annual Diocesan Festival of Choral Music and Sacred Liturgy.",
        "The festival featured performances of traditional Anglican choral anthems, contemporary Filipino liturgical hymns, and organ recitals celebrating the rich musical heritage of the Episcopal Church.",
        "In addition to performances, workshop sessions were conducted for parish choirmasters and organists on hymnody, psalmody, and congregational song leading.",
        "The festival culminated in a combined choral Choral Evensong, with over 150 choristers raising their voices in unified praise."
      ]
    },
    "5": {
      id: "5",
      title: "Episcopal Youth Assembly Gathers 200 Young Leaders for Annual Summit",
      category: "Youth & Formation",
      tagClass: "nw-tag--blue",
      date: "Aug 12, 2025",
      year: "2025",
      monthNum: "08",
      readTime: "3 min read",
      author: "Diocesan Youth Ministry",
      img: "gallery_youth.png",
      content: [
        "Over 200 youth delegates and campus ministry representatives from across Central Philippines attended the Annual Diocesan Youth Leadership Summit held at Camp Allen.",
        "Under the theme 'Called, Chosen, Sent,' young leaders participated in workshops on Christian discipleship, servant leadership, digital evangelism, and environmental advocacy.",
        "The summit provided a platform for youth to share testimony, engage in small group Bible study, and collaborate on parish youth initiatives.",
        "<blockquote>'Our young people are not merely the future of the Church — they are its vibrant present.'</blockquote>"
      ]
    },
    "6": {
      id: "6",
      title: "Joint Pastoral Statement on Care for Creation and Climate Stewardship",
      category: "Pastoral Letter",
      tagClass: "nw-tag--gold",
      date: "Jul 05, 2025",
      year: "2025",
      monthNum: "07",
      readTime: "5 min read",
      author: "Diocesan Council",
      img: "bishop_hero.png",
      content: [
        "The Diocesan Council and the Bishop have released a joint statement calling upon all parishes, institutions, and faithful to prioritize environmental protection and climate stewardship.",
        "The statement outlines practical recommendations for congregations, including reducing single-use plastics, implementing solar energy initiatives on church properties, and planting trees in local communities.",
        "The document underscores the biblical command to tend and care for God's creation, connecting environmental responsibility with Christian faith and love for neighbor."
      ]
    },
    "7": {
      id: "7",
      title: "Cathedral Parish Marks 75th Anniversary of Sanctuary Consecration",
      category: "Diocesan News",
      tagClass: "nw-tag--red",
      date: "Jun 18, 2025",
      year: "2025",
      monthNum: "06",
      readTime: "4 min read",
      author: "Cathedral Anniversary Committee",
      img: "hero3.png",
      content: [
        "Cathedral parishioners, former clergy, and ecumenical partners gathered for a Festal Eucharist celebrating the 75th Anniversary of the Cathedral Sanctuary Consecration.",
        "Presided by the Diocesan Bishop, the liturgy commemorated decades of worship, community witness, and social outreach rooted at the historic cathedral complex."
      ]
    },
    "8": {
      id: "8",
      title: "Commission on Health & Wellness Launches Rural Clinic Support Program",
      category: "Outreach & Service",
      tagClass: "nw-tag--green",
      date: "May 22, 2025",
      year: "2025",
      monthNum: "05",
      readTime: "3 min read",
      author: "Commission on Health & Wellness",
      img: "hero5.png",
      content: [
        "The Commission on Health and Wellness launched a mobile clinic initiative providing medical supplies, diagnostic kits, and telehealth equipment to rural parish mission stations."
      ]
    },
    "9": {
      id: "9",
      title: "Clergy Continuing Education Seminar Focuses on Pastoral Counseling",
      category: "Pastoral Letter",
      tagClass: "nw-tag--gold",
      date: "May 04, 2025",
      year: "2025",
      monthNum: "05",
      readTime: "4 min read",
      author: "Board of Theological Education",
      img: "bishop.png",
      content: [
        "Diocesan priests and deacons completed a 3-day continuing education seminar on trauma-informed pastoral counseling, spiritual direction, and community care."
      ]
    },
    "10": {
      id: "10",
      title: "Diocesan Disaster Response Unit Deploys Relief Supplies to Coastal Parishes",
      category: "Outreach & Service",
      tagClass: "nw-tag--green",
      date: "Apr 15, 2025",
      year: "2025",
      monthNum: "04",
      readTime: "3 min read",
      author: "Disaster Response Taskforce",
      img: "gallery_outreach.png",
      content: [
        "In response to recent severe weather, the Diocesan Disaster Taskforce dispatched food aid packages, clean water filtration kits, and emergency shelter materials."
      ]
    },
    "11": {
      id: "11",
      title: "New Mission Station Consecrated in Western Archdeaconry",
      category: "Diocesan News",
      tagClass: "nw-tag--red",
      date: "Mar 30, 2025",
      year: "2025",
      monthNum: "03",
      readTime: "4 min read",
      author: "Office of the Bishop",
      img: "gallery_worship.png",
      content: [
        "A joyful consecration service was celebrated for the newly established St. Luke Mission Station, expanding the church's outreach in rural communities."
      ]
    },
    "12": {
      id: "12",
      title: "Episcopal Church Women (ECW) Host Annual Leadership Retreat",
      category: "Youth & Formation",
      tagClass: "nw-tag--blue",
      date: "Mar 10, 2025",
      year: "2025",
      monthNum: "03",
      readTime: "4 min read",
      author: "Episcopal Church Women",
      img: "gallery_youth.png",
      content: [
        "Delegates from 24 parish ECW chapters convened for their annual leadership retreat focusing on women's empowerment, parish stewardship, and community care."
      ]
    },
    "13": {
      id: "13",
      title: "Diocesan Lenten Reflection Series Released for Parish Small Groups",
      category: "Pastoral Letter",
      tagClass: "nw-tag--gold",
      date: "Feb 12, 2026",
      year: "2026",
      monthNum: "02",
      readTime: "4 min read",
      author: "Commission on Christian Education",
      img: "bishop_hero.png",
      content: [
        "The Commission on Christian Education has published the 2026 Lenten Study Guide titled 'Journeying with Christ to the Cross,' featuring weekly reflections, scripture studies, and action steps for parish groups."
      ]
    },
    "14": {
      id: "14",
      title: "Epiphany Pastoral Address: Expanding Ministry Horizons in 2026",
      category: "Pastoral Letter",
      tagClass: "nw-tag--gold",
      date: "Jan 20, 2026",
      year: "2026",
      monthNum: "01",
      readTime: "5 min read",
      author: "Office of the Bishop",
      img: "bishop.png",
      content: [
        "In his annual Epiphany Address, the Diocesan Bishop outlined strategic initiatives for 2026, emphasizing youth mentorship, clergy wellness, and sustainable parish building projects."
      ]
    }
  };

  /* Grid order: Article 2 (next latest after featured lead Article 1) is ALWAYS at index 0 of grid! */
  var gridArticleIds = ["13", "14", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];

  /* =========================================================
     FILTERING, SEARCH & PAGINATION
  ========================================================= */
  var categorySelect = document.getElementById('categorySelect');
  var yearSelect = document.getElementById('yearSelect');
  var monthSelect = document.getElementById('monthSelect');
  var searchInput = document.getElementById('newsSearchInput');
  var resetDropdownsBtn = document.getElementById('resetDropdownsBtn');

  var leadCard = document.getElementById('leadNewsCard');
  var newsGrid = document.getElementById('newsGrid');
  var visibleCountEl = document.getElementById('visibleCount');
  var emptyState = document.getElementById('emptyState');

  var prevPageBtn = document.getElementById('prevPageBtn');
  var nextPageBtn = document.getElementById('nextPageBtn');
  var pageNumbersEl = document.getElementById('pageNumbers');
  var paginationWrap = document.getElementById('paginationWrap');

  var currentPage = 1;
  var PAGE_SIZE = 6;

  var newsMonthCodeToFullName = {
    '01': 'january jan', '02': 'february feb', '03': 'march mar', '04': 'april apr',
    '05': 'may', '06': 'june jun', '07': 'july jul', '08': 'august aug',
    '09': 'september sep', '10': 'october oct', '11': 'november nov', '12': 'december dec'
  };

  function renderGridPage() {
    var catVal = categorySelect ? categorySelect.value : 'all';
    var yearVal = yearSelect ? yearSelect.value : 'all';
    var monthVal = monthSelect ? monthSelect.value : 'all';
    var searchVal = searchInput ? searchInput.value.trim().toLowerCase() : '';
    var isSearching = searchVal.length > 0;

    // 1. Filter grid article IDs based on category, year, month & search query
    var filteredIds = gridArticleIds.filter(function (id) {
      var item = articlesData[id];
      if (!item) return false;

      // Category check
      var catMatch = (catVal === 'all' || (function () {
        if (catVal === 'pastoral') return item.category.indexOf('Pastoral') !== -1;
        if (catVal === 'diocesan') return item.category.indexOf('Diocesan') !== -1;
        if (catVal === 'outreach') return item.category.indexOf('Outreach') !== -1;
        if (catVal === 'youth') return item.category.indexOf('Youth') !== -1;
        return true;
      })());

      // Year check
      var yearMatch = isSearching || (yearVal === 'all' || item.year === yearVal);

      // Month check
      var monthMatch = isSearching || (monthVal === 'all' || item.monthNum === monthVal);

      // Search check across title, category, author, date, year, month names & content
      var mNameText = item.monthNum && newsMonthCodeToFullName[item.monthNum] ? newsMonthCodeToFullName[item.monthNum] : '';
      var textToSearch = (item.title + ' ' + item.category + ' ' + item.author + ' ' + item.date + ' ' + item.year + ' ' + mNameText + ' ' + (item.content || []).join(' ')).toLowerCase();
      var searchMatch = !isSearching || textToSearch.indexOf(searchVal) !== -1;

      return catMatch && yearMatch && monthMatch && searchMatch;
    });

    var totalFilteredGridItems = filteredIds.length;
    var totalPages = Math.ceil(totalFilteredGridItems / PAGE_SIZE) || 1;

    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    // 2. Slice items for current page (max PAGE_SIZE = 6)
    var startIndex = (currentPage - 1) * PAGE_SIZE;
    var pageIds = filteredIds.slice(startIndex, startIndex + PAGE_SIZE);

    // 3. Render HTML for grid cards on current page
    if (newsGrid) {
      if (pageIds.length === 0) {
        newsGrid.innerHTML = '';
      } else {
        newsGrid.innerHTML = pageIds.map(function (id) {
          var item = articlesData[id];
          return '<article class="nw-card nw-animate is-visible" data-news-id="' + item.id + '" data-category="' + item.category + '">' +
            '<div class="nw-card__img-wrap">' +
              '<img src="' + item.img + '" alt="' + item.title + '" class="nw-card__img" loading="lazy">' +
              '<span class="nw-tag ' + item.tagClass + '">' + item.category + '</span>' +
            '</div>' +
            '<div class="nw-card__body">' +
              '<div class="nw-card__meta">' +
                '<span class="nw-date">' + item.date + '</span>' +
                '<span class="nw-dot">&bull;</span>' +
                '<span class="nw-read-time">' + item.readTime + '</span>' +
              '</div>' +
              '<h3 class="nw-card__title">' + item.title + '</h3>' +
              '<p class="nw-card__excerpt">' + (item.content[0] || '') + '</p>' +
              '<div class="nw-card__footer">' +
                '<span class="nw-card__author">' + item.author + '</span>' +
                '<span class="nw-card__link">Read Article &rarr;</span>' +
              '</div>' +
            '</div>' +
          '</article>';
        }).join('');
      }
    }

    // Re-attach click listeners to rendered cards
    if (newsGrid) {
      newsGrid.querySelectorAll('.nw-card').forEach(function (card) {
        card.addEventListener('click', function () {
          var newsId = card.dataset.newsId;
          openArticleModal(newsId);
        });
      });
    }

    // 4. Update lead card visibility
    var leadVisible = false;
    if (leadCard) {
      var leadSearchText = (leadCard.textContent + ' november nov 11 2025 2025-11').toLowerCase();
      var leadCatMatch = (catVal === 'all' || catVal === 'diocesan');
      var leadYearMatch = isSearching || (yearVal === 'all' || yearVal === '2025');
      var leadMonthMatch = isSearching || (monthVal === 'all' || monthVal === '11');
      var leadSearchMatch = !isSearching || leadSearchText.indexOf(searchVal) !== -1;

      if (leadCatMatch && leadYearMatch && leadMonthMatch && leadSearchMatch && currentPage === 1) {
        leadCard.style.display = 'grid';
        leadVisible = true;
      } else {
        leadCard.style.display = 'none';
      }
    }

    // 5. Update total count
    var totalVisibleCount = (leadVisible ? 1 : 0) + totalFilteredGridItems;
    if (visibleCountEl) visibleCountEl.textContent = totalFilteredGridItems;

    // 6. Empty state toggle
    if (emptyState) {
      emptyState.hidden = (totalVisibleCount > 0);
    }

    // 7. Render Pagination Controls
    if (paginationWrap) {
      if (totalPages <= 1) {
        paginationWrap.style.display = 'none';
      } else {
        paginationWrap.style.display = 'flex';

        if (prevPageBtn) prevPageBtn.disabled = (currentPage === 1);
        if (nextPageBtn) nextPageBtn.disabled = (currentPage === totalPages);

        if (pageNumbersEl) {
          var numHtml = '';
          for (var p = 1; p <= totalPages; p++) {
            var activeClass = (p === currentPage) ? ' nw-page-num--active' : '';
            numHtml += '<button class="nw-page-num' + activeClass + '" data-page="' + p + '">' + p + '</button>';
          }
          pageNumbersEl.innerHTML = numHtml;

          pageNumbersEl.querySelectorAll('.nw-page-num').forEach(function (btn) {
            btn.addEventListener('click', function () {
              currentPage = parseInt(btn.dataset.page, 10);
              renderGridPage();
              window.scrollTo({ top: newsGrid.offsetTop - 120, behavior: 'smooth' });
            });
          });
        }
      }
    }
  }

  // Event Listeners for Dropdowns & Search
  if (categorySelect) {
    categorySelect.addEventListener('change', function () {
      currentPage = 1;
      renderGridPage();
    });
  }

  if (yearSelect) {
    yearSelect.addEventListener('change', function () {
      currentPage = 1;
      renderGridPage();
    });
  }

  if (monthSelect) {
    monthSelect.addEventListener('change', function () {
      currentPage = 1;
      renderGridPage();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      currentPage = 1;
      renderGridPage();
    });
  }

  if (resetDropdownsBtn) {
    resetDropdownsBtn.addEventListener('click', function () {
      if (categorySelect) categorySelect.value = 'all';
      if (yearSelect) yearSelect.value = 'all';
      if (monthSelect) monthSelect.value = 'all';
      if (searchInput) searchInput.value = '';
      currentPage = 1;
      renderGridPage();
    });
  }

  if (prevPageBtn) {
    prevPageBtn.addEventListener('click', function () {
      if (currentPage > 1) {
        currentPage--;
        renderGridPage();
        window.scrollTo({ top: newsGrid.offsetTop - 120, behavior: 'smooth' });
      }
    });
  }

  if (nextPageBtn) {
    nextPageBtn.addEventListener('click', function () {
      currentPage++;
      renderGridPage();
      window.scrollTo({ top: newsGrid.offsetTop - 120, behavior: 'smooth' });
    });
  }

  /* Initial grid render */
  renderGridPage();

  /* =========================================================
     ARTICLE READER MODAL
  ========================================================= */
  var modal = document.getElementById('articleModal');
  var modalBackdrop = document.getElementById('modalBackdrop');
  var modalCloseBtn = document.getElementById('modalCloseBtn');
  var modalDoneBtn = document.getElementById('modalDoneBtn');
  var modalTag = document.getElementById('modalTag');
  var modalDate = document.getElementById('modalDate');
  var modalReadTime = document.getElementById('modalReadTime');
  var modalTitle = document.getElementById('modalTitle');
  var modalByline = document.getElementById('modalByline');
  var modalImg = document.getElementById('modalImg');
  var modalBody = document.getElementById('modalBody');

  function openArticleModal(newsId) {
    var data = articlesData[newsId];
    if (!data) return;

    if (modalTag) {
      modalTag.textContent = data.category;
      modalTag.className = 'nw-tag ' + (data.tagClass || 'nw-tag--red');
    }
    if (modalDate) modalDate.textContent = data.date;
    if (modalReadTime) modalReadTime.textContent = data.readTime;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalByline) modalByline.textContent = 'By ' + data.author;

    if (modalImg) {
      modalImg.src = data.img;
      modalImg.alt = data.title;
    }

    if (modalBody) {
      modalBody.innerHTML = (data.content || []).map(function (paragraph) {
        if (paragraph.startsWith('<blockquote>')) return paragraph;
        return '<p>' + paragraph + '</p>';
      }).join('');
    }

    if (modal) {
      modal.hidden = false;
      document.body.classList.add('nw-modal-open');
    }
  }

  function closeArticleModal() {
    if (modal) {
      modal.hidden = true;
      document.body.classList.remove('nw-modal-open');
    }
  }

  // Attach click listener to lead card
  if (leadCard) {
    leadCard.addEventListener('click', function () {
      var newsId = leadCard.dataset.newsId || '1';
      openArticleModal(newsId);
    });
  }

  // Attach click listener to grid cards
  gridCards.forEach(function (card) {
    card.addEventListener('click', function () {
      var newsId = card.dataset.newsId;
      openArticleModal(newsId);
    });
  });

  // Modal close handlers
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeArticleModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener('click', closeArticleModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeArticleModal);

  document.addEventListener('keydown', function (e) {
    if (modal && !modal.hidden && e.key === 'Escape') {
      closeArticleModal();
    }
  });

  /* =========================================================
     SCROLL ANIMATIONS (IntersectionObserver)
  ========================================================= */
  var animEls = document.querySelectorAll('.nw-animate');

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
