/* =============================================================
   Episcopal Diocese of Central Philippines — Admin Events JS
   admin_events.js | Events & Calendar Controller Engine
   ============================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* Sidebar collapse sync */
  var sidebar = document.getElementById('sbSidebar');
  var mainContent = document.querySelector('.adm-main');

  function syncLayout() {
    if (sidebar && mainContent) {
      var isCollapsed = sidebar.classList.contains('sb-sidebar--collapsed');
      mainContent.classList.toggle('adm-main--collapsed', isCollapsed);
    }
  }
  syncLayout();

  var toggleBtn = document.getElementById('sbToggleBtn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      setTimeout(syncLayout, 10);
    });
  }

  /* DOM Form & Table Elements */
  var eventsForm = document.getElementById('eventsForm');
  var eventsTableBody = document.getElementById('eventsTableBody');
  var eventsSearchInput = document.getElementById('eventsSearchInput');
  var resetEventsBtn = document.getElementById('resetEventsBtn');
  var totalEventsCountEl = document.getElementById('totalEventsCount');

  /* Inputs */
  var evPhotoInput = document.getElementById('evPhotoInput');
  var evPhotoPreview = document.getElementById('evPhotoPreview');
  var evDateInput = document.getElementById('evDate');

  // Set default date to today
  if (evDateInput && !evDateInput.value) {
    var today = new Date().toISOString().split('T')[0];
    evDateInput.value = today;
  }

  /* Pagination Elements */
  var paginationWrap = document.getElementById('aePaginationWrap');
  var paginationInfo = document.getElementById('aePaginationInfo');
  var pageNumbersEl = document.getElementById('aePageNumbers');
  var prevPageBtn = document.getElementById('aePrevPageBtn');
  var nextPageBtn = document.getElementById('aeNextPageBtn');

  var currentPage = 1;
  var PAGE_SIZE = 10;

  /* =========================================================
     1. PHOTO LIVE PREVIEW
  ========================================================= */
  if (evPhotoInput && evPhotoPreview) {
    evPhotoInput.addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (file) {
        var reader = new FileReader();
        reader.onload = function (evt) {
          evPhotoPreview.src = evt.target.result;
        };
        reader.readAsDataURL(file);
      }
    });
  }

  /* Format date to readable string (e.g. Jul 25, 2026) */
  function formatDate(dateStr) {
    if (!dateStr) return '';
    var d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
  }

  /* =========================================================
     2. CORE PAGINATION & SEARCH RENDER ENGINE
  ========================================================= */
  function renderTablePage() {
    if (!eventsTableBody) return;

    var query = eventsSearchInput ? eventsSearchInput.value.toLowerCase().trim() : '';
    var allRows = Array.from(eventsTableBody.querySelectorAll('tr'));

    // Filter rows matching search query
    var filteredRows = allRows.filter(function (row) {
      var text = row.textContent.toLowerCase();
      return !query || text.indexOf(query) !== -1;
    });

    var totalFiltered = filteredRows.length;
    var totalPages = Math.ceil(totalFiltered / PAGE_SIZE) || 1;

    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    // Hide all rows first
    allRows.forEach(function (r) { r.style.display = 'none'; });

    // Slice and show rows for current page
    var startIndex = (currentPage - 1) * PAGE_SIZE;
    var endIndex = startIndex + PAGE_SIZE;
    var pageRows = filteredRows.slice(startIndex, endIndex);

    pageRows.forEach(function (r) {
      r.style.display = '';
    });

    // Update count badge & pagination info
    if (totalEventsCountEl) totalEventsCountEl.textContent = totalFiltered;

    if (paginationInfo) {
      if (totalFiltered === 0) {
        paginationInfo.textContent = 'No matching events found';
      } else {
        var startNum = startIndex + 1;
        var endNum = Math.min(endIndex, totalFiltered);
        paginationInfo.textContent = 'Showing ' + startNum + '-' + endNum + ' of ' + totalFiltered + ' events';
      }
    }

    // Update pagination buttons & page numbers
    if (prevPageBtn) prevPageBtn.disabled = (currentPage === 1);
    if (nextPageBtn) nextPageBtn.disabled = (currentPage === totalPages || totalFiltered === 0);

    if (pageNumbersEl) {
      pageNumbersEl.innerHTML = '';
      for (var i = 1; i <= totalPages; i++) {
        (function (pNum) {
          var btn = document.createElement('button');
          btn.className = 'ae-num-btn' + (pNum === currentPage ? ' ae-num-btn--active' : '');
          btn.textContent = pNum;
          btn.addEventListener('click', function () {
            currentPage = pNum;
            renderTablePage();
          });
          pageNumbersEl.appendChild(btn);
        })(i);
      }
    }

    if (paginationWrap) {
      paginationWrap.style.display = totalFiltered > 0 ? 'flex' : 'none';
    }
  }

  // Initial Table Render
  renderTablePage();

  /* Pagination Prev/Next Event Listeners */
  if (prevPageBtn) {
    prevPageBtn.addEventListener('click', function () {
      if (currentPage > 1) {
        currentPage--;
        renderTablePage();
      }
    });
  }

  if (nextPageBtn) {
    nextPageBtn.addEventListener('click', function () {
      var query = eventsSearchInput ? eventsSearchInput.value.toLowerCase().trim() : '';
      var allRows = Array.from(eventsTableBody.querySelectorAll('tr'));
      var filteredRows = allRows.filter(function (row) {
        return !query || row.textContent.toLowerCase().indexOf(query) !== -1;
      });
      var totalPages = Math.ceil(filteredRows.length / PAGE_SIZE) || 1;

      if (currentPage < totalPages) {
        currentPage++;
        renderTablePage();
      }
    });
  }

  if (eventsSearchInput) {
    eventsSearchInput.addEventListener('input', function () {
      currentPage = 1;
      renderTablePage();
    });
  }

  /* =========================================================
     3. FORM SUBMISSION HANDLER
  ========================================================= */
  if (eventsForm && eventsTableBody) {
    eventsForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = document.getElementById('evName').value.trim();
      var dateRaw = document.getElementById('evDate').value;

      /* Time Dropdowns */
      var startHour = document.getElementById('evStartHour').value;
      var startMin = document.getElementById('evStartMin').value;
      var startAmpm = document.getElementById('evStartAmpm').value;

      var endHour = document.getElementById('evEndHour').value;
      var endMin = document.getElementById('evEndMin').value;
      var endAmpm = document.getElementById('evEndAmpm').value;

      var timeStart = startHour + ':' + startMin + ' ' + startAmpm;
      var timeEnd = endHour + ':' + endMin + ' ' + endAmpm;
      var timeSpanStr = timeStart + ' - ' + timeEnd;

      var where = document.getElementById('evWhere').value.trim();
      var desc = document.getElementById('evDesc').value.trim();
      var organizer = document.getElementById('evOrganizer').value.trim();
      var category = document.getElementById('evCategory').value;
      var photoSrc = evPhotoPreview ? evPhotoPreview.src : 'gallery_worship.png';
      var formattedDateStr = formatDate(dateRaw);

      if (!name || !dateRaw || !where || !desc || !organizer) {
        alert('Please fill out all required fields for the Event.');
        return;
      }

      // Create new table row
      var tr = document.createElement('tr');
      tr.innerHTML = 
        '<td data-label="Date &amp; Time">' +
          '<div class="ae-date-cell">' + formattedDateStr + '</div>' +
          '<div class="ae-time-sub">' + timeSpanStr + '</div>' +
        '</td>' +
        '<td data-label="Category"><span class="ae-cat-tag">' + category + '</span></td>' +
        '<td data-label="Cover Photo"><img src="' + photoSrc + '" class="ae-thumb-img" alt="' + name + '"></td>' +
        '<td data-label="Event Name &amp; Where">' +
          '<div class="ae-table__title">' + name + '</div>' +
          '<div class="ae-table__sub">📍 ' + where + '</div>' +
        '</td>' +
        '<td data-label="Organizer">' + organizer + '</td>' +
        '<td data-label="Description"><div class="ae-table__desc">' + desc + '</div></td>' +
        '<td data-label="Actions">' +
          '<div class="ae-action-btns">' +
            '<button class="ae-icon-btn btn-edit" title="Edit Event"><svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>' +
            '<button class="ae-icon-btn ae-icon-btn--danger btn-delete" title="Delete Event"><svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>' +
          '</div>' +
        '</td>';

      // Insert row at top of table (newest scheduled event first)
      eventsTableBody.insertBefore(tr, eventsTableBody.firstChild);

      // Reset form & re-render
      eventsForm.reset();
      if (evPhotoPreview) evPhotoPreview.src = 'gallery_worship.png';
      if (evDateInput) evDateInput.value = new Date().toISOString().split('T')[0];
      
      currentPage = 1;
      renderTablePage();

      // Highlight new row
      tr.style.backgroundColor = 'rgba(200, 151, 42, 0.20)';
      setTimeout(function () {
        tr.style.backgroundColor = '';
      }, 1500);
    });
  }

  if (resetEventsBtn && eventsForm) {
    resetEventsBtn.addEventListener('click', function () {
      eventsForm.reset();
      if (evPhotoPreview) evPhotoPreview.src = 'gallery_worship.png';
      if (evDateInput) evDateInput.value = new Date().toISOString().split('T')[0];
    });
  }

  /* =========================================================
     4. EDIT & DELETE DELEGATION
  ========================================================= */
  if (eventsTableBody) {
    eventsTableBody.addEventListener('click', function (e) {
      var deleteBtn = e.target.closest('.btn-delete');
      var editBtn = e.target.closest('.btn-edit');

      if (deleteBtn) {
        var row = deleteBtn.closest('tr');
        if (row && confirm('Are you sure you want to delete this Event?')) {
          row.remove();
          renderTablePage();
        }
      } else if (editBtn) {
        var row = editBtn.closest('tr');
        if (row) {
          var nameEl = row.querySelector('.ae-table__title');
          var whereEl = row.querySelector('.ae-table__sub');
          var catEl = row.querySelector('.ae-cat-tag');
          var orgTd = row.querySelectorAll('td')[4];
          var descEl = row.querySelector('.ae-table__desc');
          var imgEl = row.querySelector('.ae-thumb-img');
          var timeSubEl = row.querySelector('.ae-time-sub');

          if (nameEl) document.getElementById('evName').value = nameEl.textContent;
          if (whereEl) document.getElementById('evWhere').value = whereEl.textContent.replace('📍', '').trim();
          if (catEl) document.getElementById('evCategory').value = catEl.textContent;
          if (orgTd) document.getElementById('evOrganizer').value = orgTd.textContent;
          if (descEl) document.getElementById('evDesc').value = descEl.textContent;
          if (imgEl && evPhotoPreview) evPhotoPreview.src = imgEl.src;

          if (timeSubEl) {
            var parts = timeSubEl.textContent.split('-');
            if (parts[0]) {
              var sMatch = parts[0].trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
              if (sMatch) {
                document.getElementById('evStartHour').value = sMatch[1].padStart(2, '0');
                document.getElementById('evStartMin').value = sMatch[2];
                document.getElementById('evStartAmpm').value = sMatch[3].toUpperCase();
              }
            }
            if (parts[1]) {
              var eMatch = parts[1].trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
              if (eMatch) {
                document.getElementById('evEndHour').value = eMatch[1].padStart(2, '0');
                document.getElementById('evEndMin').value = eMatch[2];
                document.getElementById('evEndAmpm').value = eMatch[3].toUpperCase();
              }
            }
          }

          eventsForm.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

});
