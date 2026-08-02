/* =============================================================
   Episcopal Diocese of Central Philippines — Admin News JS
   admin_news.js | News & Announcements Controller Engine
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
  var newsForm = document.getElementById('newsForm');
  var newsTableBody = document.getElementById('newsTableBody');
  var newsSearchInput = document.getElementById('newsSearchInput');
  var resetNewsBtn = document.getElementById('resetNewsBtn');
  var totalNewsCountEl = document.getElementById('totalNewsCount');

  /* Inputs */
  var nwPhotoInput = document.getElementById('nwPhotoInput');
  var nwPhotoPreview = document.getElementById('nwPhotoPreview');
  var nwDateInput = document.getElementById('nwDate');

  // Set default date picker value to today
  if (nwDateInput && !nwDateInput.value) {
    var today = new Date().toISOString().split('T')[0];
    nwDateInput.value = today;
  }

  /* Pagination Elements */
  var paginationWrap = document.getElementById('anPaginationWrap');
  var paginationInfo = document.getElementById('anPaginationInfo');
  var pageNumbersEl = document.getElementById('anPageNumbers');
  var prevPageBtn = document.getElementById('anPrevPageBtn');
  var nextPageBtn = document.getElementById('anNextPageBtn');

  var currentPage = 1;
  var PAGE_SIZE = 10;

  /* =========================================================
     1. PHOTO LIVE PREVIEW
  ========================================================= */
  if (nwPhotoInput && nwPhotoPreview) {
    nwPhotoInput.addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (file) {
        var reader = new FileReader();
        reader.onload = function (evt) {
          nwPhotoPreview.src = evt.target.result;
        };
        reader.readAsDataURL(file);
      }
    });
  }

  /* Format date to readable string (e.g. Nov 14, 2025) */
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
    if (!newsTableBody) return;

    var query = newsSearchInput ? newsSearchInput.value.toLowerCase().trim() : '';
    var allRows = Array.from(newsTableBody.querySelectorAll('tr'));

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
    if (totalNewsCountEl) totalNewsCountEl.textContent = totalFiltered;

    if (paginationInfo) {
      if (totalFiltered === 0) {
        paginationInfo.textContent = 'No matching news articles found';
      } else {
        var startNum = startIndex + 1;
        var endNum = Math.min(endIndex, totalFiltered);
        paginationInfo.textContent = 'Showing ' + startNum + '-' + endNum + ' of ' + totalFiltered + ' news articles';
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
          btn.className = 'an-num-btn' + (pNum === currentPage ? ' an-num-btn--active' : '');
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
      var query = newsSearchInput ? newsSearchInput.value.toLowerCase().trim() : '';
      var allRows = Array.from(newsTableBody.querySelectorAll('tr'));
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

  if (newsSearchInput) {
    newsSearchInput.addEventListener('input', function () {
      currentPage = 1;
      renderTablePage();
    });
  }

  /* =========================================================
     3. FORM SUBMISSION HANDLER
  ========================================================= */
  if (newsForm && newsTableBody) {
    newsForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var title = document.getElementById('nwTitle').value.trim();
      var category = document.getElementById('nwCategory').value;
      var dateRaw = document.getElementById('nwDate').value;
      var content = document.getElementById('nwContent').value.trim();
      var photoSrc = nwPhotoPreview ? nwPhotoPreview.src : 'gallery_convention.png';
      var formattedDateStr = formatDate(dateRaw);

      if (!title || !content) {
        alert('Please fill out the Title and News Content fields.');
        return;
      }

      // Create new table row
      var tr = document.createElement('tr');
      tr.innerHTML = 
        '<td data-label="Date"><div class="an-date-cell">' + formattedDateStr + '</div></td>' +
        '<td data-label="Category"><span class="an-cat-tag">' + category + '</span></td>' +
        '<td data-label="Cover Photo"><img src="' + photoSrc + '" class="an-thumb-img" alt="' + title + '"></td>' +
        '<td data-label="Article Title"><div class="an-table__title">' + title + '</div></td>' +
        '<td data-label="Content Snippet"><div class="an-table__desc">' + content + '</div></td>' +
        '<td data-label="Actions">' +
          '<div class="an-action-btns">' +
            '<button class="an-icon-btn btn-edit" title="Edit Article"><svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>' +
            '<button class="an-icon-btn an-icon-btn--danger btn-delete" title="Delete Article"><svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>' +
          '</div>' +
        '</td>';

      // Insert row at top of table (newest published first)
      newsTableBody.insertBefore(tr, newsTableBody.firstChild);

      // Reset form & re-render
      newsForm.reset();
      if (nwPhotoPreview) nwPhotoPreview.src = 'gallery_convention.png';
      if (nwDateInput) nwDateInput.value = new Date().toISOString().split('T')[0];
      
      currentPage = 1;
      renderTablePage();

      // Highlight new row
      tr.style.backgroundColor = 'rgba(200, 151, 42, 0.20)';
      setTimeout(function () {
        tr.style.backgroundColor = '';
      }, 1500);
    });
  }

  if (resetNewsBtn && newsForm) {
    resetNewsBtn.addEventListener('click', function () {
      newsForm.reset();
      if (nwPhotoPreview) nwPhotoPreview.src = 'gallery_convention.png';
      if (nwDateInput) nwDateInput.value = new Date().toISOString().split('T')[0];
    });
  }

  /* =========================================================
     4. EDIT & DELETE DELEGATION
  ========================================================= */
  if (newsTableBody) {
    newsTableBody.addEventListener('click', function (e) {
      var deleteBtn = e.target.closest('.btn-delete');
      var editBtn = e.target.closest('.btn-edit');

      if (deleteBtn) {
        var row = deleteBtn.closest('tr');
        if (row && confirm('Are you sure you want to delete this news article?')) {
          row.remove();
          renderTablePage();
        }
      } else if (editBtn) {
        var row = editBtn.closest('tr');
        if (row) {
          var titleEl = row.querySelector('.an-table__title');
          var catEl = row.querySelector('.an-cat-tag');
          var descEl = row.querySelector('.an-table__desc');
          var imgEl = row.querySelector('.an-thumb-img');

          if (titleEl) document.getElementById('nwTitle').value = titleEl.textContent;
          if (catEl) document.getElementById('nwCategory').value = catEl.textContent;
          if (descEl) document.getElementById('nwContent').value = descEl.textContent;
          if (imgEl && nwPhotoPreview) nwPhotoPreview.src = imgEl.src;

          newsForm.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

});
