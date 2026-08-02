/**
 * Episcopal Diocese of Central Philippines — ECP Constitution & Canons Page JS
 */

document.addEventListener('DOMContentLoaded', () => {

  const searchInput = document.getElementById('ccSearchInput');
  const searchClearBtn = document.getElementById('clearSearchBtn');
  const searchStatus = document.getElementById('searchStatus');
  const documentBody = document.getElementById('documentBody');
  const sectionBlocks = document.querySelectorAll('.cc-section-block');
  const tocLinks = document.querySelectorAll('.cc-toc-link');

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

        sectionBlocks.forEach(block => {
          const text = block.textContent.toLowerCase();
          if (text.includes(query)) {
            block.style.display = '';
            matchCount++;
          } else {
            block.style.display = 'none';
          }
        });

        searchStatus.textContent = `Found ${matchCount} matching section(s) for "${searchInput.value.trim()}"`;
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
    sectionBlocks.forEach(block => {
      block.style.display = '';
    });
    if (searchStatus) {
      searchStatus.textContent = 'Showing complete Constitution & Canons text';
    }
  }

  // -------------------------------------------------------
  // 2. ACTIVE SIDEBAR TOC HIGHLIGHTING (INTERSECTION OBSERVER)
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
            link.classList.add('cc-toc-link--active');
          } else {
            link.classList.remove('cc-toc-link--active');
          }
        });
      }
    });
  }, observerOptions);

  sectionBlocks.forEach(block => {
    observer.observe(block);
  });

  // -------------------------------------------------------
  // 3. FILE DOWNLOAD HELPERS (PDF & TXT BLOB)
  // -------------------------------------------------------
  function getFullTextDocument() {
    let fullText = "EPISCOPAL CHURCH IN THE PHILIPPINES\n";
    fullText += "CONSTITUTION AND CANONS\n";
    fullText += "(As amended by the 12th Provincial Synod in 2024)\n";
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
      triggerDownload('ECP_Constitution_and_Canons_2024.txt', textContent, 'text/plain;charset=utf-8');
    });
  }

  if (downloadPdfBtn) {
    downloadPdfBtn.addEventListener('click', () => {
      // Trigger print to PDF dialog or download document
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
