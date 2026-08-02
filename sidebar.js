/* =============================================================
   Episcopal Diocese of Central Philippines — Admin Sidebar JS
   sidebar.js | Collapse Toggle, Dynamic Active Links & Shortcuts
   ============================================================= */

(function () {
  function initSidebar() {
    var sidebar = document.getElementById('sbSidebar');
    var toggleBtn = document.getElementById('sbToggleBtn');
    var logoutBtn = document.getElementById('sbLogoutBtn');
    var navItems = document.querySelectorAll('.sb-nav-item');

    if (!sidebar) return;

    /* 1. Dynamic Active Link Highlighting (Exact Filename Match) */
    var pageName = (window.location.pathname.split('/').pop() || '').toLowerCase();
    if (!pageName || pageName === 'index.html') pageName = 'admin_dashboard.html';

    navItems.forEach(function (item) {
      var href = (item.getAttribute('href') || '').split('/').pop().toLowerCase();
      if (href && href === pageName) {
        navItems.forEach(function (el) { el.classList.remove('sb-nav-item--active'); });
        item.classList.add('sb-nav-item--active');
      }
    });

    /* 2. Collapse / Expand Sidebar Functionality */
    function setCollapsed(collapsed) {
      sidebar.classList.toggle('sb-sidebar--collapsed', collapsed);

      // Notify main content container if present
      var mainContent = document.querySelector('.adm-main') || document.querySelector('.main-content');
      if (mainContent) {
        mainContent.classList.toggle('adm-main--collapsed', collapsed);
      }

      if (toggleBtn) {
        var toggleIcon = toggleBtn.querySelector('.sb-toggle-icon');
        var toggleText = toggleBtn.querySelector('.sb-toggle-text');
        
        if (toggleIcon) {
          toggleIcon.innerHTML = collapsed
            ? '<polyline points="9 18 15 12 9 6"/>'
            : '<polyline points="15 18 9 12 15 6"/>';
        }
        if (toggleText) {
          toggleText.textContent = collapsed ? 'Expand' : 'Collapse Sidebar';
        }
        toggleBtn.title = collapsed ? 'Expand Sidebar' : 'Collapse Sidebar';
      }

      try {
        localStorage.setItem('edcp_sidebar_collapsed', collapsed ? 'true' : 'false');
      } catch (e) {}
    }

    // Load initial preference
    try {
      if (localStorage.getItem('edcp_sidebar_collapsed') === 'true') {
        setCollapsed(true);
      }
    } catch (e) {}

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        var isCollapsed = sidebar.classList.contains('sb-sidebar--collapsed');
        setCollapsed(!isCollapsed);
      });
    }

    var addUserBtn = document.getElementById('sbAddUserBtn');
    if (addUserBtn) {
      addUserBtn.addEventListener('click', function () {
        window.location.href = 'admin_users.html';
      });
    }

    /* 3. Logout Confirmation Handler */
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        if (confirm('Are you sure you want to log out of the EDCP Admin Portal?')) {
          window.location.href = 'admin_login.html';
        }
      });
    }

    /* 5. Mobile / iPad Pro Off-Canvas Drawer Support */
    var mobileToggle = document.getElementById('sbMobileToggle');
    var backdrop = document.getElementById('sbBackdrop');

    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'sbBackdrop';
      backdrop.className = 'sb-backdrop';
      document.body.appendChild(backdrop);
    }

    function toggleMobileDrawer(open) {
      var shouldOpen = typeof open === 'boolean' ? open : !sidebar.classList.contains('sb-sidebar--open');
      sidebar.classList.toggle('sb-sidebar--open', shouldOpen);
      backdrop.classList.toggle('sb-backdrop--active', shouldOpen);
      if (shouldOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    }

    if (mobileToggle) {
      mobileToggle.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleMobileDrawer();
      });
    }

    if (backdrop) {
      backdrop.addEventListener('click', function () {
        toggleMobileDrawer(false);
      });
    }

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1024 && sidebar.classList.contains('sb-sidebar--open')) {
        toggleMobileDrawer(false);
      }
    });

    /* 4. Keyboard Navigation Shortcuts (D, H, B, S, C, N, E, M, F, G, I, L) */
    document.addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      var key = e.key.toUpperCase();
      var keyMap = {
        'D': 'admin_dashboard.html',
        'I': 'admin_general_info.html',
        'H': 'admin_history.html',
        'V': 'admin_vision_mission.html',
        'B': 'admin_bishop.html',
        'S': 'admin_succession.html',
        'C': 'admin_churches.html',
        'M': 'admin_ministries.html',
        'N': 'admin_news.html',
        'E': 'admin_events.html',
        'G': 'admin_gallery.html',
        'K': 'admin_constitution_canons.html',
        'T': 'admin_catechism.html',
        'U': 'admin_users.html'
      };

      if (keyMap[key]) {
        window.location.href = keyMap[key];
      } else if (key === 'L') {
        if (logoutBtn) logoutBtn.click();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSidebar);
  } else {
    initSidebar();
  }
})();
