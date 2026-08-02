/* =============================================================
   Episcopal Diocese of Central Philippines — Admin Succession JS
   admin_succession.js | Succession Line Manager & Auto-Computation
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
  var bishopSuccessionForm = document.getElementById('bishopSuccessionForm');
  var successionTableBody = document.getElementById('successionTableBody');
  var successionSearchInput = document.getElementById('successionSearchInput');
  var resetSuccessionBtn = document.getElementById('resetSuccessionBtn');
  var totalBishopsCountEl = document.getElementById('totalBishopsCount');

  /* Inputs */
  var bsYearStartInput = document.getElementById('bsYearStart');
  var bsYearEndInput = document.getElementById('bsYearEnd');
  var bsDurationInput = document.getElementById('bsDuration');
  var bsPhotoInput = document.getElementById('bsPhotoInput');
  var bsPhotoPreview = document.getElementById('bsPhotoPreview');

  /* Pagination Elements */
  var paginationWrap = document.getElementById('asPaginationWrap');
  var paginationInfo = document.getElementById('asPaginationInfo');
  var pageNumbersEl = document.getElementById('asPageNumbers');
  var prevPageBtn = document.getElementById('asPrevPageBtn');
  var nextPageBtn = document.getElementById('asNextPageBtn');

  var currentPage = 1;
  var PAGE_SIZE = 10;

  /* =========================================================
     1. AUTO-COMPUTE YEARS IN SERVICE FROM 2 TEXT BOXES
  ========================================================= */
  function autoComputeDuration() {
    if (!bsYearStartInput || !bsDurationInput) return;
    var startVal = bsYearStartInput.value.trim();
    var endVal = bsYearEndInput ? bsYearEndInput.value.trim() : '';

    if (!startVal) {
      bsDurationInput.value = '';
      return;
    }

    var startYear = parseInt(startVal, 10);
    if (isNaN(startYear)) {
      bsDurationInput.value = '';
      return;
    }

    var currentYear = new Date().getFullYear();
    var endYear = currentYear;
    var isCurrent = false;

    if (!endVal || /current|present/i.test(endVal)) {
      isCurrent = true;
      endYear = currentYear;
    } else {
      var parsedEnd = parseInt(endVal, 10);
      if (!isNaN(parsedEnd)) {
        endYear = parsedEnd;
      }
    }

    var diff = Math.max(1, endYear - startYear);
    if (isCurrent) {
      bsDurationInput.value = diff + ' Years (Current)';
    } else {
      bsDurationInput.value = diff + ' Years Served';
    }
  }

  if (bsYearStartInput) {
    bsYearStartInput.addEventListener('input', autoComputeDuration);
  }
  if (bsYearEndInput) {
    bsYearEndInput.addEventListener('input', autoComputeDuration);
  }

  /* =========================================================
     2. PHOTO LIVE PREVIEW
  ========================================================= */
  if (bsPhotoInput && bsPhotoPreview) {
    bsPhotoInput.addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (file) {
        var reader = new FileReader();
        reader.onload = function (evt) {
          bsPhotoPreview.src = evt.target.result;
        };
        reader.readAsDataURL(file);
      }
    });
  }

  /* =========================================================
     3. ORDINAL BADGE AUTO-REINDEXER (1st Bishop = Top Entry)
  ========================================================= */
  function reindexOrdinals() {
    if (!successionTableBody) return;
    var rows = Array.from(successionTableBody.querySelectorAll('tr'));
    
    rows.forEach(function (row, idx) {
      var num = idx + 1;
      var ordinalBadge = row.querySelector('.as-ordinal-badge');
      if (ordinalBadge) {
        if (num === 1) {
          ordinalBadge.textContent = '1st Bishop (Founding)';
          ordinalBadge.className = 'as-ordinal-badge as-ordinal-badge--first';
        } else if (num === 2) {
          ordinalBadge.textContent = '2nd Bishop';
          ordinalBadge.className = 'as-ordinal-badge';
        } else if (num === 3) {
          ordinalBadge.textContent = '3rd Bishop';
          ordinalBadge.className = 'as-ordinal-badge';
        } else {
          ordinalBadge.textContent = num + 'th Bishop';
          ordinalBadge.className = 'as-ordinal-badge';
        }
      }
    });
  }

  /* =========================================================
     4. CORE PAGINATION & SEARCH RENDER ENGINE
  ========================================================= */
  function renderTablePage() {
    if (!successionTableBody) return;

    reindexOrdinals();

    var query = successionSearchInput ? successionSearchInput.value.toLowerCase().trim() : '';
    var allRows = Array.from(successionTableBody.querySelectorAll('tr'));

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
    if (totalBishopsCountEl) totalBishopsCountEl.textContent = totalFiltered;

    if (paginationInfo) {
      if (totalFiltered === 0) {
        paginationInfo.textContent = 'No matching bishops found';
      } else {
        var startNum = startIndex + 1;
        var endNum = Math.min(endIndex, totalFiltered);
        paginationInfo.textContent = 'Showing ' + startNum + '-' + endNum + ' of ' + totalFiltered + ' bishops';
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
          btn.className = 'as-num-btn' + (pNum === currentPage ? ' as-num-btn--active' : '');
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
      var query = successionSearchInput ? successionSearchInput.value.toLowerCase().trim() : '';
      var allRows = Array.from(successionTableBody.querySelectorAll('tr'));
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

  if (successionSearchInput) {
    successionSearchInput.addEventListener('input', function () {
      currentPage = 1;
      renderTablePage();
    });
  }

  /* =========================================================
     5. FORM SUBMISSION HANDLER
  ========================================================= */
  if (bishopSuccessionForm && successionTableBody) {
    bishopSuccessionForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = document.getElementById('bsName').value.trim();
      var installDate = document.getElementById('bsInstallationDate').value.trim();
      var yearStart = document.getElementById('bsYearStart').value.trim();
      var yearEnd = document.getElementById('bsYearEnd').value.trim() || 'Current';
      var duration = document.getElementById('bsDuration').value.trim();
      var desc = document.getElementById('bsDesc').value.trim();
      var photoSrc = bsPhotoPreview ? bsPhotoPreview.src : '../bishop.png';

      if (!name || !installDate || !yearStart || !desc) {
        alert('Please fill out all required fields (Name, Installation Date, Year Start, and Description).');
        return;
      }

      var spanText = yearStart + ' – ' + yearEnd;

      // Create new table row
      var tr = document.createElement('tr');
      tr.innerHTML = 
        '<td><span class="as-ordinal-badge">New Bishop</span></td>' +
        '<td><img src="' + photoSrc + '" class="as-thumb-img" alt="' + name + '"></td>' +
        '<td>' +
          '<div class="as-table__title">' + name + '</div>' +
          '<div class="as-table__sub">Installed: ' + installDate + '</div>' +
        '</td>' +
        '<td>' +
          '<div style="font-weight: 600;">' + spanText + '</div>' +
          '<span class="as-duration-tag">' + duration + '</span>' +
        '</td>' +
        '<td><div class="as-table__desc">' + desc + '</div></td>' +
        '<td>' +
          '<div class="as-action-btns">' +
            '<button class="as-icon-btn btn-edit" title="Edit Bishop"><svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>' +
            '<button class="as-icon-btn as-icon-btn--danger btn-delete" title="Delete Bishop"><svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>' +
          '</div>' +
        '</td>';

      // Insert row at bottom (chronological succession line)
      successionTableBody.appendChild(tr);

      // Reset form & re-render
      bishopSuccessionForm.reset();
      if (bsPhotoPreview) bsPhotoPreview.src = '../bishop.png';
      if (bsDurationInput) bsDurationInput.value = '';
      
      renderTablePage();

      // Highlight new row
      tr.style.backgroundColor = 'rgba(200, 151, 42, 0.20)';
      setTimeout(function () {
        tr.style.backgroundColor = '';
      }, 1500);
    });
  }

  if (resetSuccessionBtn && bishopSuccessionForm) {
    resetSuccessionBtn.addEventListener('click', function () {
      bishopSuccessionForm.reset();
      if (bsPhotoPreview) bsPhotoPreview.src = '../bishop.png';
      if (bsDurationInput) bsDurationInput.value = '';
    });
  }

  /* =========================================================
     6. EDIT & DELETE DELEGATION
  ========================================================= */
  if (successionTableBody) {
    successionTableBody.addEventListener('click', function (e) {
      var deleteBtn = e.target.closest('.btn-delete');
      var editBtn = e.target.closest('.btn-edit');

      if (deleteBtn) {
        var row = deleteBtn.closest('tr');
        if (row && confirm('Are you sure you want to delete this Bishop from succession?')) {
          row.remove();
          renderTablePage();
        }
      } else if (editBtn) {
        var row = editBtn.closest('tr');
        if (row) {
          var nameEl = row.querySelector('.as-table__title');
          var installEl = row.querySelector('.as-table__sub');
          var spanEl = row.querySelectorAll('td')[3].querySelector('div');
          var descEl = row.querySelector('.as-table__desc');
          var imgEl = row.querySelector('.as-thumb-img');

          if (nameEl) document.getElementById('bsName').value = nameEl.textContent;
          if (installEl) document.getElementById('bsInstallationDate').value = installEl.textContent.replace('Installed:', '').trim();
          
          if (spanEl) {
            var parts = spanEl.textContent.split(/[–\-—]/);
            if (parts.length >= 2) {
              document.getElementById('bsYearStart').value = parts[0].trim();
              document.getElementById('bsYearEnd').value = parts[1].trim();
            } else if (parts.length === 1) {
              document.getElementById('bsYearStart').value = parts[0].trim();
              document.getElementById('bsYearEnd').value = 'Current';
            }
          }

          if (descEl) document.getElementById('bsDesc').value = descEl.textContent;
          if (imgEl && bsPhotoPreview) bsPhotoPreview.src = imgEl.src;

          autoComputeDuration();
          bishopSuccessionForm.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

});
