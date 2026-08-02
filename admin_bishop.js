/* =============================================================
   Episcopal Diocese of Central Philippines — Admin Bishop JS
   admin_bishop.js | Bishop Profile, Message & Service Formation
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

  /* DOM Forms & Tables */
  var bishopProfileForm = document.getElementById('bishopProfileForm');
  var bishopMessageForm = document.getElementById('bishopMessageForm');
  var serviceMilestoneForm = document.getElementById('serviceMilestoneForm');
  var serviceTableBody = document.getElementById('serviceTableBody');
  var serviceSearchInput = document.getElementById('serviceSearchInput');
  var resetServiceBtn = document.getElementById('resetServiceBtn');
  var totalServiceCountEl = document.getElementById('totalServiceCount');

  /* Bishop Photo Live Preview */
  var bpPhotoInput = document.getElementById('bpPhotoInput');
  var bpPhotoPreview = document.getElementById('bpPhotoPreview');

  if (bpPhotoInput && bpPhotoPreview) {
    bpPhotoInput.addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (file) {
        var reader = new FileReader();
        reader.onload = function (evt) {
          bpPhotoPreview.src = evt.target.result;
        };
        reader.readAsDataURL(file);
      }
    });
  }

  /* Pagination Elements */
  var paginationWrap = document.getElementById('abPaginationWrap');
  var paginationInfo = document.getElementById('abPaginationInfo');
  var pageNumbersEl = document.getElementById('abPageNumbers');
  var prevPageBtn = document.getElementById('abPrevPageBtn');
  var nextPageBtn = document.getElementById('abNextPageBtn');

  var currentPage = 1;
  var PAGE_SIZE = 10;

  /* =========================================================
     1. FORM HANDLERS (Profile & Message)
  ========================================================= */
  if (bishopProfileForm) {
    bishopProfileForm.addEventListener('submit', function (e) {
      e.preventDefault();
      alert("Bishop's Profile information saved successfully!");
    });
  }

  if (bishopMessageForm) {
    bishopMessageForm.addEventListener('submit', function (e) {
      e.preventDefault();
      alert("Message from the Bishop saved successfully!");
    });
  }

  /* =========================================================
     2. CORE SERVICE & FORMATION PAGINATION ENGINE
  ========================================================= */
  function renderTablePage() {
    if (!serviceTableBody) return;

    var query = serviceSearchInput ? serviceSearchInput.value.toLowerCase().trim() : '';
    var allRows = Array.from(serviceTableBody.querySelectorAll('tr'));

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
    if (totalServiceCountEl) totalServiceCountEl.textContent = totalFiltered;

    if (paginationInfo) {
      if (totalFiltered === 0) {
        paginationInfo.textContent = 'No matching service milestones found';
      } else {
        var startNum = startIndex + 1;
        var endNum = Math.min(endIndex, totalFiltered);
        paginationInfo.textContent = 'Showing ' + startNum + '-' + endNum + ' of ' + totalFiltered + ' entries';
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
          btn.className = 'ab-num-btn' + (pNum === currentPage ? ' ab-num-btn--active' : '');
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
      var query = serviceSearchInput ? serviceSearchInput.value.toLowerCase().trim() : '';
      var allRows = Array.from(serviceTableBody.querySelectorAll('tr'));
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

  if (serviceSearchInput) {
    serviceSearchInput.addEventListener('input', function () {
      currentPage = 1;
      renderTablePage();
    });
  }

  /* =========================================================
     3. SERVICE & FORMATION FORM SUBMISSION HANDLER
  ========================================================= */
  if (serviceMilestoneForm && serviceTableBody) {
    serviceMilestoneForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var year = document.getElementById('sfYear').value.trim();
      var title = document.getElementById('sfTitle').value.trim();
      var desc = document.getElementById('sfDesc').value.trim();

      if (!year || !title || !desc) {
        alert('Please fill out all required fields for the Service & Formation milestone.');
        return;
      }

      // Create new table row (Year/Duration, Title, Description — NO category, NO location!)
      var tr = document.createElement('tr');
      tr.innerHTML = 
        '<td><span class="ab-year-badge">' + year + '</span></td>' +
        '<td><div class="ab-table__title">' + title + '</div></td>' +
        '<td><div class="ab-table__desc">' + desc + '</div></td>' +
        '<td>' +
          '<div class="ab-action-btns">' +
            '<button class="ab-icon-btn btn-edit" title="Edit Milestone"><svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>' +
            '<button class="ab-icon-btn ab-icon-btn--danger btn-delete" title="Delete Milestone"><svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>' +
          '</div>' +
        '</td>';

      // Insert at top of table
      serviceTableBody.insertBefore(tr, serviceTableBody.firstChild);

      // Reset form, reset page to 1 & re-render pagination
      serviceMilestoneForm.reset();
      currentPage = 1;
      renderTablePage();

      // Highlight new row
      tr.style.backgroundColor = 'rgba(200, 151, 42, 0.20)';
      setTimeout(function () {
        tr.style.backgroundColor = '';
      }, 1500);
    });
  }

  if (resetServiceBtn && serviceMilestoneForm) {
    resetServiceBtn.addEventListener('click', function () {
      serviceMilestoneForm.reset();
    });
  }

  /* =========================================================
     4. EDIT & DELETE DELEGATION
  ========================================================= */
  if (serviceTableBody) {
    serviceTableBody.addEventListener('click', function (e) {
      var deleteBtn = e.target.closest('.btn-delete');
      var editBtn = e.target.closest('.btn-edit');

      if (deleteBtn) {
        var row = deleteBtn.closest('tr');
        if (row && confirm('Are you sure you want to delete this service & formation milestone?')) {
          row.remove();
          renderTablePage();
        }
      } else if (editBtn) {
        var row = editBtn.closest('tr');
        if (row) {
          var yearEl = row.querySelector('.ab-year-badge');
          var titleEl = row.querySelector('.ab-table__title');
          var descEl = row.querySelector('.ab-table__desc');

          if (yearEl) document.getElementById('sfYear').value = yearEl.textContent;
          if (titleEl) document.getElementById('sfTitle').value = titleEl.textContent;
          if (descEl) document.getElementById('sfDesc').value = descEl.textContent;

          serviceMilestoneForm.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

});
