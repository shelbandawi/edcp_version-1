/* =============================================================
   Episcopal Diocese of Central Philippines — Admin Dashboard JS
   dashboard.js | Bento Dashboard Interactivity & Handlers
   ============================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* Sync main content container with sidebar collapse state */
  var sidebar = document.getElementById('sbSidebar');
  var mainContent = document.querySelector('.adm-main');

  function syncLayout() {
    if (sidebar && mainContent) {
      var isCollapsed = sidebar.classList.contains('sb-sidebar--collapsed');
      mainContent.classList.toggle('adm-main--collapsed', isCollapsed);
    }
  }

  syncLayout();

  // Listen for sidebar toggle clicks
  var toggleBtn = document.getElementById('sbToggleBtn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      setTimeout(syncLayout, 10);
    });
  }

  /* Filter pill tags interactivity */
  var pillTags = document.querySelectorAll('.db-pill-tag');
  pillTags.forEach(function (tag) {
    tag.addEventListener('click', function (e) {
      e.preventDefault();
      pillTags.forEach(function (t) { t.classList.remove('db-pill-tag--active'); });
      tag.classList.add('db-pill-tag--active');
    });
  });

});
