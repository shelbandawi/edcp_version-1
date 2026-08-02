/* =============================================================
   Episcopal Diocese of Central Philippines — Admin Churches JS
   admin_churches.js | Churches & Parishes Directory Engine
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
  var churchForm = document.getElementById('churchForm');
  var churchTableBody = document.getElementById('churchTableBody');
  var churchSearchInput = document.getElementById('churchSearchInput');
  var resetChurchBtn = document.getElementById('resetChurchBtn');
  var totalChurchesCountEl = document.getElementById('totalChurchesCount');

  /* Inputs */
  var chPhotoInput = document.getElementById('chPhotoInput');
  var chPhotoPreview = document.getElementById('chPhotoPreview');

  /* Pagination Elements */
  var paginationWrap = document.getElementById('acPaginationWrap');
  var paginationInfo = document.getElementById('acPaginationInfo');
  var pageNumbersEl = document.getElementById('acPageNumbers');
  var prevPageBtn = document.getElementById('acPrevPageBtn');
  var nextPageBtn = document.getElementById('acNextPageBtn');

  var currentPage = 1;
  var PAGE_SIZE = 10;

  /* =========================================================
     1. PHOTO LIVE PREVIEW
  ========================================================= */
  if (chPhotoInput && chPhotoPreview) {
    chPhotoInput.addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (file) {
        var reader = new FileReader();
        reader.onload = function (evt) {
          chPhotoPreview.src = evt.target.result;
        };
        reader.readAsDataURL(file);
      }
    });
  }

  /* Helper to get CSS class for Category tag */
  function getCategoryClass(cat) {
    var c = (cat || '').toLowerCase();
    if (c.indexOf('cathedral') !== -1) return 'ac-cat-tag--cathedral';
    if (c.indexOf('parish') !== -1) return 'ac-cat-tag--parish';
    if (c.indexOf('mission') !== -1) return 'ac-cat-tag--mission';
    return 'ac-cat-tag--preaching';
  }

  /* =========================================================
     2. CORE PAGINATION & SEARCH RENDER ENGINE
  ========================================================= */
  function renderTablePage() {
    if (!churchTableBody) return;

    var query = churchSearchInput ? churchSearchInput.value.toLowerCase().trim() : '';
    var allRows = Array.from(churchTableBody.querySelectorAll('tr'));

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
    if (totalChurchesCountEl) totalChurchesCountEl.textContent = totalFiltered;

    if (paginationInfo) {
      if (totalFiltered === 0) {
        paginationInfo.textContent = 'No matching churches found';
      } else {
        var startNum = startIndex + 1;
        var endNum = Math.min(endIndex, totalFiltered);
        paginationInfo.textContent = 'Showing ' + startNum + '-' + endNum + ' of ' + totalFiltered + ' churches';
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
          btn.className = 'ac-num-btn' + (pNum === currentPage ? ' ac-num-btn--active' : '');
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
      var query = churchSearchInput ? churchSearchInput.value.toLowerCase().trim() : '';
      var allRows = Array.from(churchTableBody.querySelectorAll('tr'));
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

  if (churchSearchInput) {
    churchSearchInput.addEventListener('input', function () {
      currentPage = 1;
      renderTablePage();
    });
  }

  /* =========================================================
     3. FORM SUBMISSION HANDLER
  ========================================================= */
  if (churchForm && churchTableBody) {
    churchForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = document.getElementById('chName').value.trim();
      var category = document.getElementById('chCategory').value;
      var street = document.getElementById('chStreet').value.trim();
      var city = document.getElementById('chCity').value.trim();
      var province = document.getElementById('chProvince').value.trim();
      var postal = document.getElementById('chPostal').value.trim();
      var contact = document.getElementById('chContact').value.trim();
      var email = document.getElementById('chEmail').value.trim();
      var priest = document.getElementById('chPriest').value.trim();
      var photoSrc = chPhotoPreview ? chPhotoPreview.src : 'hero3.png';

      if (!name || !street || !city || !province || !contact || !email || !priest) {
        alert('Please fill out all required fields for the Church entry (Name, Category, Street, City, Province, Contact, Email, Priest).');
        return;
      }

      // Combine formatted full address
      var fullAddress = street + ', ' + city + ', ' + province + (postal ? ' ' + postal : '');
      var encodedLoc = encodeURIComponent(fullAddress);
      var autoMapEmbed = 'https://maps.google.com/maps?q=' + encodedLoc + '&t=&z=15&ie=UTF8&iwloc=&output=embed';
      var autoMapExternal = 'https://maps.google.com/?q=' + encodedLoc;
      var catClass = getCategoryClass(category);

      // Create new table row
      var tr = document.createElement('tr');
      tr.innerHTML = 
        '<td data-label="Category"><span class="ac-cat-tag ' + catClass + '">' + category + '</span></td>' +
        '<td data-label="Photo"><img src="' + photoSrc + '" class="ac-thumb-img" alt="' + name + '"></td>' +
        '<td data-label="Church Name & Address">' +
          '<div class="ac-table__title">' + name + '</div>' +
          '<div class="ac-table__sub" data-street="' + street + '" data-city="' + city + '" data-province="' + province + '" data-postal="' + postal + '" data-map-embed="' + autoMapEmbed + '" data-map-external="' + autoMapExternal + '">' + fullAddress + '</div>' +
          '<a href="' + autoMapExternal + '" target="_blank" style="font-size: 0.74rem; color: var(--ac-crimson); font-weight: 600; text-decoration: none;">📍 Auto Map Link &nearr;</a>' +
        '</td>' +
        '<td data-label="Parish Priest">' + priest + '</td>' +
        '<td data-label="Contact Details">' +
          '<div style="font-weight: 500; font-size: 0.84rem;">' + contact + '</div>' +
          '<div class="ac-table__sub">' + email + '</div>' +
        '</td>' +
        '<td data-label="Actions">' +
          '<div class="ac-action-btns">' +
            '<button class="ac-icon-btn btn-edit" title="Edit Church"><svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>' +
            '<button class="ac-icon-btn ac-icon-btn--danger btn-delete" title="Delete Church"><svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>' +
          '</div>' +
        '</td>';

      // Insert row at top of table
      churchTableBody.insertBefore(tr, churchTableBody.firstChild);

      // Reset form & re-render
      churchForm.reset();
      if (chPhotoPreview) chPhotoPreview.src = 'hero3.png';
      currentPage = 1;
      renderTablePage();

      // Highlight new row
      tr.style.backgroundColor = 'rgba(200, 151, 42, 0.20)';
      setTimeout(function () {
        tr.style.backgroundColor = '';
      }, 1500);
    });
  }

  if (resetChurchBtn && churchForm) {
    resetChurchBtn.addEventListener('click', function () {
      churchForm.reset();
      if (chPhotoPreview) chPhotoPreview.src = '../hero3.png';
    });
  }

  /* =========================================================
     4. EDIT & DELETE DELEGATION
  ========================================================= */
  if (churchTableBody) {
    churchTableBody.addEventListener('click', function (e) {
      var deleteBtn = e.target.closest('.btn-delete');
      var editBtn = e.target.closest('.btn-edit');

      if (deleteBtn) {
        var row = deleteBtn.closest('tr');
        if (row && confirm('Are you sure you want to delete this Church entry?')) {
          row.remove();
          renderTablePage();
        }
      } else if (editBtn) {
        var row = editBtn.closest('tr');
        if (row) {
          var catEl = row.querySelector('.ac-cat-tag');
          var nameEl = row.querySelector('.ac-table__title');
          var addrEl = row.querySelector('.ac-table__sub[data-street], .ac-table__title + .ac-table__sub');
          var priestTd = row.querySelectorAll('td')[3];
          var contactTd = row.querySelectorAll('td')[4];
          var imgEl = row.querySelector('.ac-thumb-img');

          if (catEl) document.getElementById('chCategory').value = catEl.textContent;
          if (nameEl) document.getElementById('chName').value = nameEl.textContent;

          if (addrEl) {
            if (addrEl.dataset.street) {
              document.getElementById('chStreet').value = addrEl.dataset.street;
              document.getElementById('chCity').value = addrEl.dataset.city || '';
              document.getElementById('chProvince').value = addrEl.dataset.province || '';
              document.getElementById('chPostal').value = addrEl.dataset.postal || '';
            } else {
              // Fallback split string
              var parts = addrEl.textContent.split(',');
              document.getElementById('chStreet').value = parts[0] ? parts[0].trim() : '';
              document.getElementById('chCity').value = parts[1] ? parts[1].trim() : '';
              document.getElementById('chProvince').value = parts[2] ? parts[2].trim() : '';
              document.getElementById('chPostal').value = '';
            }
          }

          if (priestTd) document.getElementById('chPriest').value = priestTd.textContent;

          if (contactTd) {
            var phoneDiv = contactTd.querySelector('div:first-child');
            var emailDiv = contactTd.querySelector('.ac-table__sub');
            if (phoneDiv) document.getElementById('chContact').value = phoneDiv.textContent;
            if (emailDiv) document.getElementById('chEmail').value = emailDiv.textContent;
          }

          if (imgEl && chPhotoPreview) chPhotoPreview.src = imgEl.src;

          churchForm.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

});

/* =========================================================
   DYNAMIC WORSHIP SCHEDULE ENTRIES
========================================================= */
var worshipCount = 1;

function addWorshipEntry() {
  worshipCount++;
  var list = document.getElementById('worshipScheduleList');
  if (!list) return;
  var div = document.createElement('div');
  div.className = 'ac-schedule-card';
  div.innerHTML = 
    '<div class="ac-schedule-header">' +
      '<span class="ac-schedule-title">Worship Entry #' + worshipCount + '</span>' +
      '<button type="button" class="ac-remove-sched-btn" onclick="removeWorshipEntry(this)" title="Remove Entry">&times;</button>' +
    '</div>' +
    '<div class="ac-form-grid">' +
      '<div class="ac-form-group ac-col-4">' +
        '<label class="ac-label">Day of the Week (Mon - Sun) *</label>' +
        '<select class="ac-select ws-day" required>' +
          '<option value="Sunday">Sunday</option>' +
          '<option value="Monday">Monday</option>' +
          '<option value="Tuesday">Tuesday</option>' +
          '<option value="Wednesday">Wednesday</option>' +
          '<option value="Thursday">Thursday</option>' +
          '<option value="Friday">Friday</option>' +
          '<option value="Saturday">Saturday</option>' +
        '</select>' +
      '</div>' +
      '<div class="ac-form-group ac-col-4">' +
        '<label class="ac-label">Start Time *</label>' +
        '<input type="time" class="ac-input ws-start" value="08:00" required>' +
      '</div>' +
      '<div class="ac-form-group ac-col-4">' +
        '<label class="ac-label">Finish Time *</label>' +
        '<input type="time" class="ac-input ws-finish" value="10:00" required>' +
      '</div>' +
      '<div class="ac-form-group ac-col-12">' +
        '<label class="ac-label">Service Title &amp; Details</label>' +
        '<input type="text" class="ac-input ws-service-title" placeholder="e.g. Solemn High Mass &amp; Sunday School or Evensong Service">' +
      '</div>' +
    '</div>';
  list.appendChild(div);
}

function removeWorshipEntry(btn) {
  var card = btn.closest('.ac-schedule-card');
  var container = card.parentElement;
  if (container.children.length > 1) {
    card.remove();
  } else {
    alert('You must keep at least one worship schedule entry.');
  }
}
