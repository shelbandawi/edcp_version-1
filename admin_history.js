/* =============================================================
   Episcopal Diocese of Central Philippines — Admin History JS
   admin_history.js | Overview Form, Milestone Entry & Pagination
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

  /* DOM Elements */
  var overviewForm = document.getElementById('overviewForm');
  var milestoneForm = document.getElementById('milestoneForm');
  var historyTableBody = document.getElementById('historyTableBody');
  var historySearchInput = document.getElementById('historySearchInput');
  var resetFormBtn = document.getElementById('resetFormBtn');
  var totalMilestonesCountEl = document.getElementById('totalMilestonesCount');

  /* Pagination Elements */
  var paginationWrap = document.getElementById('ahPaginationWrap');
  var paginationInfo = document.getElementById('ahPaginationInfo');
  var pageNumbersEl = document.getElementById('ahPageNumbers');
  var prevPageBtn = document.getElementById('ahPrevPageBtn');
  var nextPageBtn = document.getElementById('ahNextPageBtn');

  var currentPage = 1;
  var PAGE_SIZE = 10;

  /* =========================================================
     1. OVERVIEW NARRATIVE FORM HANDLER
  ========================================================= */
  if (overviewForm) {
    overviewForm.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Diocesan History Overview Narrative saved successfully!');
    });
  }

  /* =========================================================
     2. CORE PAGINATION & SEARCH RENDER ENGINE
  ========================================================= */
  function renderTablePage() {
    if (!historyTableBody) return;

    var query = historySearchInput ? historySearchInput.value.toLowerCase().trim() : '';
    var allRows = Array.from(historyTableBody.querySelectorAll('tr'));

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
    if (totalMilestonesCountEl) totalMilestonesCountEl.textContent = totalFiltered;

    if (paginationInfo) {
      if (totalFiltered === 0) {
        paginationInfo.textContent = 'No matching milestones found';
      } else {
        var startNum = startIndex + 1;
        var endNum = Math.min(endIndex, totalFiltered);
        paginationInfo.textContent = 'Showing ' + startNum + '-' + endNum + ' of ' + totalFiltered + ' milestones';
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
          btn.className = 'ah-num-btn' + (pNum === currentPage ? ' ah-num-btn--active' : '');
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

  // Initial Page Render
  renderTablePage();

  /* Pagination Button Event Listeners */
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
      var query = historySearchInput ? historySearchInput.value.toLowerCase().trim() : '';
      var allRows = Array.from(historyTableBody.querySelectorAll('tr'));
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

  if (historySearchInput) {
    historySearchInput.addEventListener('input', function () {
      currentPage = 1;
      renderTablePage();
    });
  }

  /* =========================================================
     3. CHRONOLOGICAL MILESTONE FORM SUBMISSION HANDLER
  ========================================================= */
  if (milestoneForm && historyTableBody) {
    milestoneForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var year = document.getElementById('msYear').value.trim();
      var title = document.getElementById('msTitle').value.trim();
      var desc = document.getElementById('msDesc').value.trim();

      if (!year || !title || !desc) {
        alert('Please fill out all required milestone fields (Year, Title, and Description).');
        return;
      }

      // Create new table row element matching history.html fields
      var tr = document.createElement('tr');
      tr.innerHTML = 
        '<td><span class="ah-year-badge">' + year + '</span></td>' +
        '<td>' +
          '<div class="ah-table__title">' + title + '</div>' +
        '</td>' +
        '<td>' +
          '<div class="ah-table__desc">' + desc + '</div>' +
        '</td>' +
        '<td>' +
          '<div class="ah-action-btns">' +
            '<button class="ah-icon-btn btn-edit" title="Edit Milestone"><svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>' +
            '<button class="ah-icon-btn ah-icon-btn--danger btn-delete" title="Delete Milestone"><svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>' +
          '</div>' +
        '</td>';

      // Insert at top of table body
      historyTableBody.insertBefore(tr, historyTableBody.firstChild);

      // Reset form, go to page 1 & re-render pagination
      milestoneForm.reset();
      currentPage = 1;
      renderTablePage();

      // Highlight new row
      tr.style.backgroundColor = 'rgba(200, 151, 42, 0.20)';
      setTimeout(function () {
        tr.style.backgroundColor = '';
      }, 1500);
    });
  }

  if (resetFormBtn && milestoneForm) {
    resetFormBtn.addEventListener('click', function () {
      milestoneForm.reset();
    });
  }

  /* =========================================================
     4. EDIT & DELETE ROW DELEGATION
  ========================================================= */
  if (historyTableBody) {
    historyTableBody.addEventListener('click', function (e) {
      var deleteBtn = e.target.closest('.btn-delete');
      var editBtn = e.target.closest('.btn-edit');

      if (deleteBtn) {
        var row = deleteBtn.closest('tr');
        if (row && confirm('Are you sure you want to delete this historical milestone?')) {
          row.remove();
          renderTablePage();
        }
      } else if (editBtn) {
        var row = editBtn.closest('tr');
        if (row) {
          var yearEl = row.querySelector('.ah-year-badge');
          var titleEl = row.querySelector('.ah-table__title');
          var descEl = row.querySelector('.ah-table__desc');

          if (yearEl) document.getElementById('msYear').value = yearEl.textContent;
          if (titleEl) document.getElementById('msTitle').value = titleEl.textContent;
          if (descEl) document.getElementById('msDesc').value = descEl.textContent;

          // Scroll to form card
          milestoneForm.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

});
