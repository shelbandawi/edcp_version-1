/**
 * Episcopal Diocese of Central Philippines — Contact Us JS
 * Handles online inquiry form submission & forwarding simulation to Admin Dashboard.
 */

document.addEventListener('DOMContentLoaded', () => {

  const contactForm = document.getElementById('contactForm');
  const senderName = document.getElementById('senderName');
  const senderEmail = document.getElementById('senderEmail');
  const senderPhone = document.getElementById('senderPhone');
  const inquirySubject = document.getElementById('inquirySubject');
  const inquiryMessage = document.getElementById('inquiryMessage');
  const submitBtn = document.getElementById('submitBtn');
  const formSuccessAlert = document.getElementById('formSuccessAlert');
  const alertSuccessTitle = document.getElementById('alertSuccessTitle');
  const alertSuccessMessage = document.getElementById('alertSuccessMessage');

  const errName = document.getElementById('errName');
  const errEmail = document.getElementById('errEmail');
  const errPhone = document.getElementById('errPhone');
  const errSubject = document.getElementById('errSubject');
  const errMessage = document.getElementById('errMessage');

  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Clear previous errors
    resetErrors();

    // Validate Fields
    let isValid = true;

    if (!senderName.value.trim()) {
      showError(senderName, errName);
      isValid = false;
    }

    if (!senderEmail.value.trim() || !validateEmail(senderEmail.value.trim())) {
      showError(senderEmail, errEmail);
      isValid = false;
    }

    if (!senderPhone.value.trim()) {
      showError(senderPhone, errPhone);
      isValid = false;
    }

    if (!inquirySubject.value) {
      showError(inquirySubject, errSubject);
      isValid = false;
    }

    if (!inquiryMessage.value.trim()) {
      showError(inquiryMessage, errMessage);
      isValid = false;
    }

    if (!isValid) return;

    // Simulate Form Submission & Admin Forwarding
    const ticketId = 'EDCP-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
    
    const inquiryPayload = {
      id: ticketId,
      name: senderName.value.trim(),
      email: senderEmail.value.trim(),
      phone: senderPhone.value.trim(),
      subject: inquirySubject.value,
      message: inquiryMessage.value.trim(),
      submittedAt: new Date().toISOString(),
      status: 'Pending Admin Review'
    };

    // Store in localStorage for Admin Dashboard sync
    try {
      const existingInquiries = JSON.parse(localStorage.getItem('edcp_admin_inquiries') || '[]');
      existingInquiries.unshift(inquiryPayload);
      localStorage.setItem('edcp_admin_inquiries', JSON.stringify(existingInquiries));
    } catch (err) {
      console.warn('Unable to write inquiry to localStorage:', err);
    }

    // Show Success State
    if (formSuccessAlert) {
      alertSuccessTitle.textContent = `Inquiry Sent! (Ticket #${ticketId})`;
      alertSuccessMessage.textContent = `Thank you, ${senderName.value.trim()}. Your message has been forwarded to the Administrator Dashboard. A representative will contact you at ${senderEmail.value.trim()}.`;
      formSuccessAlert.hidden = false;
      formSuccessAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // Reset Form
    contactForm.reset();
  });

  function showError(inputEl, errEl) {
    if (inputEl) inputEl.classList.add('con-input--error');
    if (errEl) errEl.hidden = false;
  }

  function resetErrors() {
    [senderName, senderEmail, senderPhone, inquirySubject, inquiryMessage].forEach(el => {
      if (el) el.classList.remove('con-input--error');
    });
    [errName, errEmail, errPhone, errSubject, errMessage].forEach(el => {
      if (el) el.hidden = true;
    });
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

});
