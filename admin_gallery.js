/* =============================================================
   Episcopal Diocese of Central Philippines — Admin Gallery JS
   admin_gallery.js | Visual Album Cards Grid Controller Engine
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

  /* DOM Form & Grid Elements */
  var galleryForm = document.getElementById('galleryForm');
  var albumsGridContainer = document.getElementById('albumsGridContainer');
  var gallerySearchInput = document.getElementById('gallerySearchInput');
  var resetGalleryBtn = document.getElementById('resetGalleryBtn');
  var totalPhotosCountEl = document.getElementById('totalPhotosCount');

  /* Inputs */
  var agPhotoInput = document.getElementById('agPhotoInput');
  var agPhotoPreview = document.getElementById('agPhotoPreview');
  var agMultiPreviewStrip = document.getElementById('agMultiPreviewStrip');
  var agDateInput = document.getElementById('agDate');

  /* Modal Elements */
  var agAlbumModal = document.getElementById('agAlbumModal');
  var modalAlbumTitle = document.getElementById('modalAlbumTitle');
  var modalAlbumMeta = document.getElementById('modalAlbumMeta');
  var modalAlbumGrid = document.getElementById('modalAlbumGrid');
  var closeModalBtn = document.getElementById('closeModalBtn');

  // Set default date to today
  if (agDateInput && !agDateInput.value) {
    var today = new Date().toISOString().split('T')[0];
    agDateInput.value = today;
  }

  /* Pagination Elements */
  var paginationWrap = document.getElementById('agPaginationWrap');
  var paginationInfo = document.getElementById('agPaginationInfo');
  var pageNumbersEl = document.getElementById('agPageNumbers');
  var prevPageBtn = document.getElementById('agPrevPageBtn');
  var nextPageBtn = document.getElementById('agNextPageBtn');

  var currentPage = 1;
  var PAGE_SIZE = 6; // 6 Album cards per grid page
  var currentSelectedFiles = [];

  /* =========================================================
     1. MULTI-PHOTO LIVE PREVIEW STRIP
  ========================================================= */
  if (agPhotoInput && agPhotoPreview) {
    agPhotoInput.addEventListener('change', function (e) {
      var files = Array.from(e.target.files || []);
      currentSelectedFiles = files;

      if (agMultiPreviewStrip) agMultiPreviewStrip.innerHTML = '';

      if (files.length > 0) {
        // Main preview image
        var reader0 = new FileReader();
        reader0.onload = function (evt) { agPhotoPreview.src = evt.target.result; };
        reader0.readAsDataURL(files[0]);

        // Preview strip for multiple files
        if (agMultiPreviewStrip && files.length > 1) {
          var maxStrip = Math.min(files.length, 5);
          for (var i = 0; i < maxStrip; i++) {
            (function (fileObj) {
              var r = new FileReader();
              r.onload = function (ev) {
                var img = document.createElement('img');
                img.className = 'ag-strip-thumb';
                img.src = ev.target.result;
                agMultiPreviewStrip.appendChild(img);
              };
              r.readAsDataURL(fileObj);
            })(files[i]);
          }

          if (files.length > 5) {
            var moreBadge = document.createElement('div');
            moreBadge.className = 'ag-strip-more';
            moreBadge.textContent = '+' + (files.length - 5);
            agMultiPreviewStrip.appendChild(moreBadge);
          }
        }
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
     2. CORE PAGINATION & SEARCH RENDER ENGINE FOR CARDS
  ========================================================= */
  function renderGridPage() {
    if (!albumsGridContainer) return;

    var query = gallerySearchInput ? gallerySearchInput.value.toLowerCase().trim() : '';
    var allCards = Array.from(albumsGridContainer.querySelectorAll('.ag-album-card'));

    // Filter cards matching search query
    var filteredCards = allCards.filter(function (card) {
      var text = card.textContent.toLowerCase();
      return !query || text.indexOf(query) !== -1;
    });

    var totalFiltered = filteredCards.length;
    var totalPages = Math.ceil(totalFiltered / PAGE_SIZE) || 1;

    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    // Hide all cards first
    allCards.forEach(function (c) { c.style.display = 'none'; });

    // Slice and show cards for current page
    var startIndex = (currentPage - 1) * PAGE_SIZE;
    var endIndex = startIndex + PAGE_SIZE;
    var pageCards = filteredCards.slice(startIndex, endIndex);

    pageCards.forEach(function (c) {
      c.style.display = 'flex';
    });

    // Update count badge & pagination info
    if (totalPhotosCountEl) totalPhotosCountEl.textContent = totalFiltered;

    if (paginationInfo) {
      if (totalFiltered === 0) {
        paginationInfo.textContent = 'No matching album collections found';
      } else {
        var startNum = startIndex + 1;
        var endNum = Math.min(endIndex, totalFiltered);
        paginationInfo.textContent = 'Showing ' + startNum + '-' + endNum + ' of ' + totalFiltered + ' album collections';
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
          btn.className = 'ag-num-btn' + (pNum === currentPage ? ' ag-num-btn--active' : '');
          btn.textContent = pNum;
          btn.addEventListener('click', function () {
            currentPage = pNum;
            renderGridPage();
          });
          pageNumbersEl.appendChild(btn);
        })(i);
      }
    }

    if (paginationWrap) {
      paginationWrap.style.display = totalFiltered > 0 ? 'flex' : 'none';
    }
  }

  // Initial Grid Render
  renderGridPage();

  /* Pagination Prev/Next Event Listeners */
  if (prevPageBtn) {
    prevPageBtn.addEventListener('click', function () {
      if (currentPage > 1) {
        currentPage--;
        renderGridPage();
      }
    });
  }

  if (nextPageBtn) {
    nextPageBtn.addEventListener('click', function () {
      var query = gallerySearchInput ? gallerySearchInput.value.toLowerCase().trim() : '';
      var allCards = Array.from(albumsGridContainer.querySelectorAll('.ag-album-card'));
      var filteredCards = allCards.filter(function (card) {
        return !query || card.textContent.toLowerCase().indexOf(query) !== -1;
      });
      var totalPages = Math.ceil(filteredCards.length / PAGE_SIZE) || 1;

      if (currentPage < totalPages) {
        currentPage++;
        renderGridPage();
      }
    });
  }

  if (gallerySearchInput) {
    gallerySearchInput.addEventListener('input', function () {
      currentPage = 1;
      renderGridPage();
    });
  }

  /* Existing Photos Elements */
  var agExistingWrap = document.getElementById('agExistingWrap');
  var agExistingPhotosGrid = document.getElementById('agExistingPhotosGrid');
  var agExistingCount = document.getElementById('agExistingCount');

  var editingCardRef = null;
  var currentAlbumPhotos = [];

  function resetExistingPhotosState() {
    if (agExistingWrap) agExistingWrap.style.display = 'none';
    if (agExistingPhotosGrid) agExistingPhotosGrid.innerHTML = '';
    currentAlbumPhotos = [];
    editingCardRef = null;
    var submitBtnSpan = galleryForm ? galleryForm.querySelector('.ag-btn-submit') : null;
    if (submitBtnSpan) submitBtnSpan.textContent = '+ Create Photo Album Collection';
  }

  function renderExistingPhotosGrid() {
    if (!agExistingPhotosGrid) return;
    agExistingPhotosGrid.innerHTML = '';

    if (agExistingCount) agExistingCount.textContent = currentAlbumPhotos.length;

    currentAlbumPhotos.forEach(function (src, idx) {
      var item = document.createElement('div');
      item.className = 'ag-existing-item';
      item.innerHTML = 
        '<img src="' + src + '" class="ag-existing-img" alt="Album photo ' + (idx + 1) + '">' +
        '<button type="button" class="ag-remove-photo-btn" data-idx="' + idx + '" title="Remove photo from album">' +
          '<svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
        '</button>';

      var removeBtn = item.querySelector('.ag-remove-photo-btn');
      if (removeBtn) {
        removeBtn.addEventListener('click', function () {
          currentAlbumPhotos.splice(idx, 1);
          renderExistingPhotosGrid();
          if (editingCardRef) {
            var badgeEl = editingCardRef.querySelector('.ag-album-count-badge');
            var btnPhotosEl = editingCardRef.querySelector('.ag-btn-view-photos span');
            var countStr = '📸 ' + currentAlbumPhotos.length + (currentAlbumPhotos.length > 1 ? ' Photos' : ' Photo');
            if (badgeEl) badgeEl.textContent = countStr;
            if (btnPhotosEl) btnPhotosEl.textContent = '👁️ View ' + currentAlbumPhotos.length + ' Photos';
          }
        });
      }
      agExistingPhotosGrid.appendChild(item);
    });
  }
  /* =========================================================
     3. FORM SUBMISSION HANDLER (CREATE / UPDATE ALBUM CARD)
  ========================================================= */
  if (galleryForm && albumsGridContainer) {
    galleryForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var title = document.getElementById('agTitle').value.trim();
      var category = document.getElementById('agCategory').value;
      var dateRaw = document.getElementById('agDate').value;
      var location = document.getElementById('agLocation').value.trim();
      var photoSrc = agPhotoPreview ? agPhotoPreview.src : 'gallery_worship.png';
      var formattedDateStr = formatDate(dateRaw);

      // Determine photo count (existing photos + newly selected files)
      var newFilesCount = currentSelectedFiles.length;
      var totalPhotosCount = (editingCardRef && currentAlbumPhotos.length > 0)
        ? (currentAlbumPhotos.length + newFilesCount)
        : (newFilesCount > 0 ? newFilesCount : (currentAlbumPhotos.length > 0 ? currentAlbumPhotos.length : 1));

      var countStr = '📸 ' + totalPhotosCount + (totalPhotosCount > 1 ? ' Photos' : ' Photo');
      var viewBtnStr = '👁️ View ' + totalPhotosCount + ' Photos';

      if (!title || !category || !dateRaw || !location) {
        alert('Please fill out all required fields for the Photo entry.');
        return;
      }

      if (editingCardRef) {
        // UPDATE EXISTING ALBUM CARD
        var titleEl = editingCardRef.querySelector('.ag-album-card-title');
        var catEl = editingCardRef.querySelector('.ag-album-cat-tag');
        var badgeEl = editingCardRef.querySelector('.ag-album-count-badge');
        var metaItems = editingCardRef.querySelectorAll('.ag-meta-item');
        var coverImg = editingCardRef.querySelector('.ag-album-cover-img');
        var viewBtnSpan = editingCardRef.querySelector('.ag-btn-view-photos span');

        if (titleEl) titleEl.textContent = title;
        if (catEl) catEl.textContent = category;
        if (badgeEl) badgeEl.textContent = countStr;
        if (coverImg) coverImg.src = photoSrc;
        if (viewBtnSpan) viewBtnSpan.textContent = viewBtnStr;
        if (metaItems[0]) metaItems[0].innerHTML = '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> ' + formattedDateStr;
        if (metaItems[1]) metaItems[1].innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg> ' + location;

        // Highlight updated card
        editingCardRef.style.backgroundColor = 'rgba(200, 151, 42, 0.20)';
        setTimeout(function () { editingCardRef.style.backgroundColor = ''; }, 1500);

      } else {
        // CREATE NEW VISUAL ALBUM CARD
        var card = document.createElement('article');
        card.className = 'ag-album-card';
        card.innerHTML = 
          '<div class="ag-album-cover-wrap">' +
            '<img src="' + photoSrc + '" class="ag-album-cover-img" alt="' + title + '">' +
            '<span class="ag-album-count-badge">' + countStr + '</span>' +
            '<span class="ag-album-cat-tag">' + category + '</span>' +
          '</div>' +
          '<div class="ag-album-card-body">' +
            '<h3 class="ag-album-card-title">' + title + '</h3>' +
            '<div class="ag-album-meta">' +
              '<div class="ag-meta-item"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> ' + formattedDateStr + '</div>' +
              '<div class="ag-meta-item"><svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg> ' + location + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="ag-album-card-actions">' +
            '<button class="ag-btn-view-photos" title="View Album Photos"><span>' + viewBtnStr + '</span></button>' +
            '<div class="ag-card-icon-btns">' +
              '<button class="ag-icon-btn btn-edit" title="Edit Album"><svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>' +
              '<button class="ag-icon-btn ag-icon-btn--danger btn-delete" title="Delete Album"><svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>' +
            '</div>' +
          '</div>';

        albumsGridContainer.insertBefore(card, albumsGridContainer.firstChild);
      }

      // Reset form & state
      galleryForm.reset();
      currentSelectedFiles = [];
      resetExistingPhotosState();
      if (agPhotoPreview) agPhotoPreview.src = 'gallery_worship.png';
      if (agMultiPreviewStrip) agMultiPreviewStrip.innerHTML = '';
      if (agDateInput) agDateInput.value = new Date().toISOString().split('T')[0];
      
      currentPage = 1;
      renderGridPage();

      albumsGridContainer.scrollIntoView({ behavior: 'smooth' });
    });
  }

  if (resetGalleryBtn && galleryForm) {
    resetGalleryBtn.addEventListener('click', function () {
      galleryForm.reset();
      currentSelectedFiles = [];
      resetExistingPhotosState();
      if (agPhotoPreview) agPhotoPreview.src = 'gallery_worship.png';
      if (agMultiPreviewStrip) agMultiPreviewStrip.innerHTML = '';
      if (agDateInput) agDateInput.value = new Date().toISOString().split('T')[0];
    });
  }

  /* =========================================================
     4. EDIT, DELETE & ALBUM LIGHTBOX MODAL HANDLERS
  ========================================================= */
  if (albumsGridContainer) {
    albumsGridContainer.addEventListener('click', function (e) {
      var deleteBtn = e.target.closest('.btn-delete');
      var editBtn = e.target.closest('.btn-edit');
      var viewPhotosBtn = e.target.closest('.ag-btn-view-photos');
      var coverWrap = e.target.closest('.ag-album-cover-wrap');

      if (deleteBtn) {
        var card = deleteBtn.closest('.ag-album-card');
        if (card && confirm('Are you sure you want to delete this album collection?')) {
          if (editingCardRef === card) resetExistingPhotosState();
          card.remove();
          renderGridPage();
        }
      } else if (editBtn) {
        var card = editBtn.closest('.ag-album-card');
        if (card) {
          editingCardRef = card;
          var titleEl = card.querySelector('.ag-album-card-title');
          var metaItems = card.querySelectorAll('.ag-meta-item');
          var catEl = card.querySelector('.ag-album-cat-tag');
          var badgeEl = card.querySelector('.ag-album-count-badge');
          var imgEl = card.querySelector('.ag-album-cover-img');

          if (titleEl) document.getElementById('agTitle').value = titleEl.textContent;
          if (catEl) document.getElementById('agCategory').value = catEl.textContent;
          if (metaItems[1]) document.getElementById('agLocation').value = metaItems[1].textContent.trim();
          if (imgEl && agPhotoPreview) agPhotoPreview.src = imgEl.src;

          // Parse count
          var countText = badgeEl ? badgeEl.textContent : '1 Photo';
          var numPhotos = parseInt(countText.replace(/\D/g, '')) || 12;

          // Populate current album photos array
          var sampleImages = [
            imgEl ? imgEl.src : 'gallery_worship.png',
            'gallery_convention.png',
            'gallery_youth.png',
            'gallery_outreach.png',
            'bishop_ceremony.png',
            'hero1.png',
            'hero2.png',
            'hero3.png',
            'hero4.png',
            'hero5.png'
          ];
          currentAlbumPhotos = [];
          for (var k = 0; k < numPhotos; k++) {
            currentAlbumPhotos.push(sampleImages[k % sampleImages.length]);
          }

          // Render existing photos grid & show container
          if (agExistingWrap) agExistingWrap.style.display = 'flex';
          renderExistingPhotosGrid();

          // Change submit button text
          var submitBtnSpan = galleryForm ? galleryForm.querySelector('.ag-btn-submit') : null;
          if (submitBtnSpan) submitBtnSpan.textContent = '✓ Update Photo Album Collection';

          galleryForm.scrollIntoView({ behavior: 'smooth' });
        }
      } else if (viewPhotosBtn || coverWrap) {
        // Open Album Lightbox Modal
        var card = (viewPhotosBtn || coverWrap).closest('.ag-album-card');
        if (card && agAlbumModal && modalAlbumGrid) {
          var titleEl = card.querySelector('.ag-album-card-title');
          var badgeEl = card.querySelector('.ag-album-count-badge');
          var metaItems = card.querySelectorAll('.ag-meta-item');
          var coverImg = card.querySelector('.ag-album-cover-img');

          var title = titleEl ? titleEl.textContent : 'Album Photos';
          var countText = badgeEl ? badgeEl.textContent : '1 Photo';
          var locationText = metaItems[1] ? metaItems[1].textContent.trim() : '';

          if (modalAlbumTitle) modalAlbumTitle.textContent = title;
          if (modalAlbumMeta) modalAlbumMeta.textContent = countText + ' • ' + locationText;

          // Populate sample modal grid photos
          modalAlbumGrid.innerHTML = '';
          var sampleImages = [
            coverImg ? coverImg.src : 'gallery_worship.png',
            'gallery_convention.png',
            'gallery_youth.png',
            'gallery_outreach.png',
            'bishop_ceremony.png',
            'hero1.png',
            'hero2.png',
            'hero3.png',
            'hero4.png',
            'hero5.png'
          ];

          var totalImagesCount = parseInt(countText.replace(/\D/g, '')) || 12;
          for (var k = 0; k < totalImagesCount; k++) {
            var imgSrc = sampleImages[k % sampleImages.length];
            var imgEl = document.createElement('img');
            imgEl.className = 'ag-modal-img';
            imgEl.src = imgSrc;
            imgEl.alt = title + ' image ' + (k + 1);
            modalAlbumGrid.appendChild(imgEl);
          }

          agAlbumModal.style.display = 'flex';
        }
      }
    });
  }

  // Close Modal Handler
  if (closeModalBtn && agAlbumModal) {
    closeModalBtn.addEventListener('click', function () {
      agAlbumModal.style.display = 'none';
    });
  }

  if (agAlbumModal) {
    agAlbumModal.addEventListener('click', function (e) {
      if (e.target === agAlbumModal) {
        agAlbumModal.style.display = 'none';
      }
    });
  }

});
