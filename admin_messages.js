/* =============================================================
   Episcopal Diocese of Central Philippines — Admin Messages JS
   admin_messages.js | Split Inbox & Message Reader Engine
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
  var msgListContainer = document.getElementById('msgListContainer');
  var msgSearchInput = document.getElementById('msgSearchInput');
  var tabAllBtn = document.getElementById('tabAllBtn');
  var tabUnreadBtn = document.getElementById('tabUnreadBtn');
  var tabReadBtn = document.getElementById('tabReadBtn');

  var headerUnreadCount = document.getElementById('headerUnreadCount');
  var totalMessagesCount = document.getElementById('totalMessagesCount');

  /* Reader Pane Elements */
  var readerContentPane = document.getElementById('readerContentPane');
  var readerPlaceholderPane = document.getElementById('readerPlaceholderPane');

  var readerSubject = document.getElementById('readerSubject');
  var senderAvatar = document.getElementById('senderAvatar');
  var senderName = document.getElementById('senderName');
  var senderDate = document.getElementById('senderDate');
  var senderEmail = document.getElementById('senderEmail');
  var senderPhone = document.getElementById('senderPhone');
  var senderCategory = document.getElementById('senderCategory');
  var messageBodyText = document.getElementById('messageBodyText');

  var markUnreadBtn = document.getElementById('markUnreadBtn');
  var deleteMsgBtn = document.getElementById('deleteMsgBtn');

  /* Sample Incoming Diocesan Messages Data (Sorted Newest First) */
  var messagesData = [
    {
      id: 'msg-101',
      senderName: 'Maria Clara Santos',
      senderEmail: 'mc.santos@gmail.com',
      senderPhone: '+63 917 555 3482',
      dateStr: 'Jul 23, 2026 • 2:45 PM',
      subject: 'Inquiry Regarding Holy Matrimony & Wedding Liturgy Schedule',
      category: 'Sacramental Services',
      isUnread: true,
      body: 'Grace and peace to the Secretariat of the Episcopal Diocese of Central Philippines,\n\nMy fiancé and I are planning our wedding liturgy for early next year and would like to inquire about the requirements, available dates, and pre-marital counseling seminars at the Cathedral of the Holy Trinity in Quezon City.\n\nCould you kindly forward us the guidelines and schedule of available officiants?\n\nRespectfully,\nMaria Clara Santos'
    },
    {
      id: 'msg-102',
      senderName: 'Engr. Gabriel Mendoza',
      senderEmail: 'gabriel.mendoza@buildcorp.ph',
      senderPhone: '+63 920 888 1923',
      dateStr: 'Jul 22, 2026 • 10:15 AM',
      subject: 'Confirmation of Medical & Healthcare Mission Logistics',
      category: 'Outreach & Service',
      isUnread: true,
      body: 'Dear Diocesan Outreach Committee,\n\nOn behalf of our volunteer engineering and medical group, I am writing to confirm our partnership for the upcoming Medical & Dental Mission Drive at St. Peter\'s Mission Station in Palawan.\n\nWe have secured 15 boxes of essential medicines and pediatric supplies. Please advise us regarding the exact turnover location and local transport arrangement upon our arrival in Puerto Princesa.\n\nBlessings,\nEngr. Gabriel Mendoza'
    },
    {
      id: 'msg-103',
      senderName: 'Dr. Teresa De Joya',
      senderEmail: 'teresa.dejoya@ust.edu.ph',
      senderPhone: '+63 918 333 7741',
      dateStr: 'Jul 21, 2026 • 4:30 PM',
      subject: 'Diocesan Youth Leadership Camp Sponsorship Inquiry',
      category: 'Youth & Education',
      isUnread: true,
      body: 'Greetings in Christ,\n\nOur parish youth council at St. Stephen\'s Parish in Taytay would like to sponsor 10 young delegates for the upcoming Diocesan Youth Leadership Camp at Cathedral Heights.\n\nCould you please send us the official registration forms, fee breakdown, and waiver forms? We look forward to supporting our young leaders in their spiritual development.\n\nFaithfully yours,\nDr. Teresa De Joya'
    },
    {
      id: 'msg-104',
      senderName: 'Capt. Alejandro Reyes',
      senderEmail: 'a.reyes@maritime-ph.com',
      senderPhone: '+63 919 444 6102',
      dateStr: 'Jul 18, 2026 • 11:20 AM',
      subject: 'Mass Intention & Thanksgiving Offering Request',
      category: 'Worship & Liturgy',
      isUnread: false,
      body: 'Dear Reverend Father / Secretariat,\n\nI would like to request a Thanksgiving Mass Intention for my family during the upcoming Sunday Eucharistic Liturgy at the Cathedral. Enclosed with this message is our parish pledge contribution.\n\nPlease include our family in the prayers of the faithful.\n\nWith gratitude,\nCapt. Alejandro Reyes'
    },
    {
      id: 'msg-105',
      senderName: 'Sister Patricia Evangelista',
      senderEmail: 'patricia.evangelista@diocesan.ph',
      senderPhone: '+63 917 222 9054',
      dateStr: 'Jul 15, 2026 • 9:00 AM',
      subject: 'Annual Synod & Convention Delegates Directory Update',
      category: 'Diocesan Conventions',
      isUnread: false,
      body: 'Dear Diocesan Secretariat,\n\nAttached is the verified roster of lay and clergy delegates from the Southern Archdeaconry for the 45th Annual Diocesan Synod.\n\nKindly acknowledge receipt and let us know if additional credential forms are needed prior to the opening ceremony.\n\nIn Christ,\nSister Patricia Evangelista'
    }
  ];

  var currentFilter = 'all'; // 'all', 'unread', 'read'
  var activeMsgId = null;

  /* =========================================================
     1. UNREAD & TOTAL COUNTERS
  ========================================================= */
  function updateCounters() {
    var unreadCount = messagesData.filter(function (m) { return m.isUnread; }).length;
    var totalCount = messagesData.length;

    if (headerUnreadCount) headerUnreadCount.textContent = unreadCount;
    if (totalMessagesCount) totalMessagesCount.textContent = totalCount;

    // Sidebar badge sync
    var sbBadge = document.querySelector('.sb-unread-badge');
    if (sbBadge) {
      sbBadge.textContent = unreadCount;
      sbBadge.style.display = unreadCount > 0 ? 'inline-flex' : 'none';
    }
  }

  /* DOM Elements for Stepper Bar */
  var prevMsgBtn = document.getElementById('prevMsgBtn');
  var nextMsgBtn = document.getElementById('nextMsgBtn');
  var visibleRangeText = document.getElementById('visibleRangeText');
  var totalVisibleCount = document.getElementById('totalVisibleCount');

  var stepperIndex = 0;
  var filteredCount = 0;

  function updateStepperState() {
    var maxIndex = Math.max(0, filteredCount - 2);
    if (stepperIndex > maxIndex) stepperIndex = maxIndex;
    if (stepperIndex < 0) stepperIndex = 0;

    // Smooth scroll list to target card slot
    if (msgListContainer) {
      msgListContainer.scrollTo({
        top: stepperIndex * 142,
        behavior: 'smooth'
      });
    }

    // Update range counter text
    if (visibleRangeText && totalVisibleCount) {
      if (filteredCount === 0) {
        visibleRangeText.textContent = '0 - 0';
        totalVisibleCount.textContent = '0';
      } else {
        var start = stepperIndex + 1;
        var end = Math.min(filteredCount, stepperIndex + 2);
        visibleRangeText.textContent = start + ' - ' + end;
        totalVisibleCount.textContent = filteredCount;
      }
    }

    // Enable/disable navigation buttons
    if (prevMsgBtn) prevMsgBtn.disabled = (stepperIndex <= 0);
    if (nextMsgBtn) nextMsgBtn.disabled = (stepperIndex >= maxIndex || filteredCount <= 2);
  }

  if (prevMsgBtn) {
    prevMsgBtn.addEventListener('click', function () {
      if (stepperIndex > 0) {
        stepperIndex--;
        updateStepperState();
      }
    });
  }

  if (nextMsgBtn) {
    nextMsgBtn.addEventListener('click', function () {
      var maxIndex = Math.max(0, filteredCount - 2);
      if (stepperIndex < maxIndex) {
        stepperIndex++;
        updateStepperState();
      }
    });
  }

  // Wheel Stepper Listener (smooth card-by-card step instead of raw jerky scrolling)
  if (msgListContainer) {
    var wheelTimer = null;
    msgListContainer.addEventListener('wheel', function (e) {
      e.preventDefault();
      if (wheelTimer) return;
      wheelTimer = setTimeout(function () { wheelTimer = null; }, 180);

      var maxIndex = Math.max(0, filteredCount - 2);
      if (e.deltaY > 0 && stepperIndex < maxIndex) {
        stepperIndex++;
        updateStepperState();
      } else if (e.deltaY < 0 && stepperIndex > 0) {
        stepperIndex--;
        updateStepperState();
      }
    }, { passive: false });
  }

  /* =========================================================
     2. RENDER MESSAGE LIST (LEFT PANEL)
  ========================================================= */
  function renderMessageList() {
    if (!msgListContainer) return;
    msgListContainer.innerHTML = '';

    var query = msgSearchInput ? msgSearchInput.value.toLowerCase().trim() : '';

    var filtered = messagesData.filter(function (msg) {
      // Filter by tab status
      if (currentFilter === 'unread' && !msg.isUnread) return false;
      if (currentFilter === 'read' && msg.isUnread) return false;

      // Filter by search query
      if (query) {
        var text = (msg.senderName + ' ' + msg.senderEmail + ' ' + msg.subject + ' ' + msg.category + ' ' + msg.body).toLowerCase();
        return text.indexOf(query) !== -1;
      }
      return true;
    });

    filteredCount = filtered.length;

    if (filtered.length === 0) {
      msgListContainer.innerHTML = 
        '<div class="am-empty-list">' +
          '<svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>' +
          '<span>No messages found matching your criteria.</span>' +
        '</div>';
      updateStepperState();
      return;
    }

    filtered.forEach(function (msg) {
      var item = document.createElement('div');
      var isSelected = (msg.id === activeMsgId);

      var classes = ['am-msg-item'];
      if (msg.isUnread) classes.push('am-msg-item--unread');
      if (isSelected) classes.push('am-msg-item--active');
      item.className = classes.join(' ');
      item.setAttribute('data-id', msg.id);

      var initial = msg.senderName ? msg.senderName.charAt(0).toUpperCase() : 'M';
      var timeStr = msg.dateStr ? msg.dateStr.split('•')[0].trim() : '';

      item.innerHTML = 
        '<div class="am-msg-avatar">' + initial + '</div>' +
        '<div class="am-msg-body-wrap">' +
          '<div class="am-msg-top-row">' +
            '<span class="am-msg-sender">' + escapeHtml(msg.senderName) + '</span>' +
            '<div class="am-msg-meta-right">' +
              (msg.isUnread ? '<span class="am-unread-pill">NEW</span>' : '') +
              '<span class="am-msg-time">' + escapeHtml(timeStr) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="am-msg-subject">' + escapeHtml(msg.subject) + '</div>' +
          '<div class="am-msg-snippet">' + escapeHtml(msg.body.replace(/\n+/g, ' ')) + '</div>' +
          '<div class="am-msg-bottom-row">' +
            '<span class="am-msg-cat-badge">' + escapeHtml(msg.category) + '</span>' +
          '</div>' +
        '</div>';

      item.addEventListener('click', function () {
        selectMessage(msg.id);
      });

      msgListContainer.appendChild(item);
    });

    updateCounters();
    updateStepperState();
  }

  /* =========================================================
     3. SELECT & READ MESSAGE (RIGHT PANEL)
  ========================================================= */
  function selectMessage(id) {
    activeMsgId = id;
    var msg = messagesData.find(function (m) { return m.id === id; });

    if (!msg) {
      if (readerContentPane) readerContentPane.style.display = 'none';
      if (readerPlaceholderPane) readerPlaceholderPane.style.display = 'flex';
      renderMessageList();
      return;
    }

    // Automatically mark as read when opened
    msg.isUnread = false;

    // Show reader content, hide placeholder
    if (readerContentPane) readerContentPane.style.display = 'flex';
    if (readerPlaceholderPane) readerPlaceholderPane.style.display = 'none';

    // Populate Reader details
    if (readerSubject) readerSubject.textContent = msg.subject;
    if (senderAvatar) senderAvatar.textContent = msg.senderName.charAt(0).toUpperCase();
    if (senderName) senderName.textContent = msg.senderName;
    if (senderDate) senderDate.textContent = msg.dateStr;
    if (senderCategory) senderCategory.textContent = msg.category;
    if (senderEmail) {
      senderEmail.textContent = msg.senderEmail;
      senderEmail.href = 'mailto:' + msg.senderEmail;
    }
    if (senderPhone) {
      senderPhone.textContent = msg.senderPhone;
      senderPhone.href = 'tel:' + msg.senderPhone.replace(/\s+/g, '');
    }
    if (messageBodyText) messageBodyText.textContent = msg.body;

    renderMessageList();

    // Auto-scroll to message reader pane on mobile view
    if (window.innerWidth <= 860) {
      var rightPanel = document.querySelector('.am-right-panel');
      if (rightPanel) {
        rightPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }


  /* =========================================================
     4. FILTER TABS & SEARCH LISTENERS
  ========================================================= */
  function setTabActive(activeBtn) {
    [tabAllBtn, tabUnreadBtn, tabReadBtn].forEach(function (btn) {
      if (btn) btn.classList.remove('am-tab-btn--active');
    });
    if (activeBtn) activeBtn.classList.add('am-tab-btn--active');
  }

  var msgFilterSelect = document.getElementById('msgFilterSelect');
  if (msgFilterSelect) {
    msgFilterSelect.addEventListener('change', function () {
      currentFilter = this.value;
      renderMessageList();
    });
  }

  if (msgSearchInput) {
    msgSearchInput.addEventListener('input', function () {
      renderMessageList();
    });
  }


  /* =========================================================
     5. TOOLBAR ACTION BUTTONS (MARK UNREAD & DELETE)
  ========================================================= */
  if (markUnreadBtn) {
    markUnreadBtn.addEventListener('click', function () {
      if (!activeMsgId) return;
      var msg = messagesData.find(function (m) { return m.id === activeMsgId; });
      if (msg) {
        msg.isUnread = true;
        // Deselect & show list
        activeMsgId = null;
        if (readerContentPane) readerContentPane.style.display = 'none';
        if (readerPlaceholderPane) readerPlaceholderPane.style.display = 'flex';
        renderMessageList();
      }
    });
  }

  if (deleteMsgBtn) {
    deleteMsgBtn.addEventListener('click', function () {
      if (!activeMsgId) return;
      if (confirm('Are you sure you want to delete this message?')) {
        messagesData = messagesData.filter(function (m) { return m.id !== activeMsgId; });
        activeMsgId = null;
        if (readerContentPane) readerContentPane.style.display = 'none';
        if (readerPlaceholderPane) readerPlaceholderPane.style.display = 'flex';
        renderMessageList();
      }
    });
  }

  // Initial load: select first message automatically
  renderMessageList();
  if (messagesData.length > 0) {
    selectMessage(messagesData[0].id);
  }

  function escapeHtml(text) {
    if (!text) return '';
    return text.replace(/[&<>"']/g, function(m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
    });
  }

});

