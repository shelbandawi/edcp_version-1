document.addEventListener('DOMContentLoaded', function () {
  
  // 1. Update Copyright Year
  var yearEl = document.getElementById('ecp-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Back to Top Button (Applies to all pages)
  var backToTopBtn = document.getElementById('ecpBackToTop');

  if (!backToTopBtn) {
    backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'ecpBackToTop';
    backToTopBtn.className = 'ecp-back-to-top';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    backToTopBtn.setAttribute('title', 'Back to top');
    backToTopBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
    document.body.appendChild(backToTopBtn);
  }

  function toggleBackToTop() {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('ecp-back-to-top--visible');
    } else {
      backToTopBtn.classList.remove('ecp-back-to-top--visible');
    }
  }

  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  toggleBackToTop();

  backToTopBtn.addEventListener('click', function () {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

});
