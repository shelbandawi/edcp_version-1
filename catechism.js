/**
 * Episcopal Diocese of Central Philippines — The Catechism JS
 */

document.addEventListener('DOMContentLoaded', () => {

  const searchInput = document.getElementById('catSearchInput');
  const searchClearBtn = document.getElementById('clearSearchBtn');
  const searchStatus = document.getElementById('searchStatus');
  const documentBody = document.getElementById('documentBody');
  const topicCards = document.querySelectorAll('.cat-topic-card');
  const tocLinks = document.querySelectorAll('.cat-toc-link');

  const downloadPdfBtn = document.getElementById('downloadPdfBtn');
  const downloadTxtBtn = document.getElementById('downloadTxtBtn');
  const printDocBtn = document.getElementById('printDocBtn');
  const ctaDownloadBtn = document.getElementById('ctaDownloadBtn');

  // -------------------------------------------------------
  // 1. LIVE SEARCH & FILTERING
  // -------------------------------------------------------
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.trim().toLowerCase();

      if (query.length > 0) {
        if (searchClearBtn) searchClearBtn.hidden = false;
        let matchCount = 0;

        topicCards.forEach(card => {
          const text = card.textContent.toLowerCase();
          if (text.includes(query)) {
            card.style.display = '';
            matchCount++;

            // Expand passages details if search term matches inside
            const details = card.querySelectorAll('details');
            details.forEach(d => {
              if (d.textContent.toLowerCase().includes(query)) {
                d.open = true;
              }
            });
          } else {
            card.style.display = 'none';
          }
        });

        searchStatus.textContent = `Found ${matchCount} matching topic(s) for "${searchInput.value.trim()}"`;
      } else {
        resetSearch();
      }
    });

    if (searchClearBtn) {
      searchClearBtn.addEventListener('click', () => {
        searchInput.value = '';
        resetSearch();
      });
    }
  }

  function resetSearch() {
    if (searchClearBtn) searchClearBtn.hidden = true;
    topicCards.forEach(card => {
      card.style.display = '';
    });
    if (searchStatus) {
      searchStatus.textContent = 'Showing complete Outline of the Faith';
    }
  }

  // -------------------------------------------------------
  // 2. ACTIVE SIDEBAR TOC HIGHLIGHTING
  // -------------------------------------------------------
  const observerOptions = {
    root: null,
    rootMargin: '-80px 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        tocLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('cat-toc-link--active');
          } else {
            link.classList.remove('cat-toc-link--active');
          }
        });
      }
    });
  }, observerOptions);

  topicCards.forEach(card => {
    observer.observe(card);
  });

  // -------------------------------------------------------
  // 3. FILE DOWNLOAD HELPERS (PDF & TXT BLOB)
  // -------------------------------------------------------
  function getFullTextDocument() {
    let fullText = "EPISCOPAL CHURCH IN THE PHILIPPINES\n";
    fullText += "THE CATECHISM: AN OUTLINE OF THE FAITH\n";
    fullText += "=========================================================\n\n";

    if (documentBody) {
      fullText += documentBody.innerText;
    }
    return fullText;
  }

  function triggerDownload(filename, content, type) {
    const blob = new Blob([content], { type: type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  if (downloadTxtBtn) {
    downloadTxtBtn.addEventListener('click', () => {
      const textContent = getFullTextDocument();
      triggerDownload('ECP_Catechism_Outline_of_Faith.txt', textContent, 'text/plain;charset=utf-8');
    });
  }

  if (downloadPdfBtn) {
    downloadPdfBtn.addEventListener('click', () => {
      window.print();
    });
  }

  if (ctaDownloadBtn) {
    ctaDownloadBtn.addEventListener('click', () => {
      window.print();
    });
  }

  if (printDocBtn) {
    printDocBtn.addEventListener('click', () => {
      window.print();
    });
  }

});
