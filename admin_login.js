/* =============================================================
   Episcopal Diocese of Central Philippines — Admin Login JS
   admin_login.js | Microsoft Style Form Controller
   ============================================================= */

function showAlert(msg, isSuccess) {
  var alertBox = document.getElementById('alAlert');
  var alertMessage = document.getElementById('alAlertMessage');

  if (!alertBox || !alertMessage) return;

  alertMessage.textContent = msg;
  alertBox.style.background = isSuccess ? 'rgba(16, 185, 129, 0.08)' : 'rgba(166, 25, 46, 0.08)';
  alertBox.style.borderColor = isSuccess ? 'rgba(16, 185, 129, 0.30)' : 'rgba(166, 25, 46, 0.25)';
  alertBox.style.color = isSuccess ? '#065F46' : '#A6192E';
  alertBox.style.display = 'flex';
}

function hideAlert() {
  var alertBox = document.getElementById('alAlert');
  if (alertBox) alertBox.style.display = 'none';
}

function handleFormSubmit() {
  hideAlert();

  var usernameInput = document.getElementById('alUsername');
  var passwordInput = document.getElementById('alPassword');

  var username = usernameInput ? usernameInput.value.trim() : '';
  var password = passwordInput ? passwordInput.value : '';

  if (!username) {
    showAlert('Please enter your email address or username.', false);
    if (usernameInput) usernameInput.focus();
    return;
  }

  if (!password) {
    showAlert('Please enter your password.', false);
    if (passwordInput) passwordInput.focus();
    return;
  }

  var btnSubmit = document.getElementById('btnSubmit');
  var btnText = document.getElementById('btnText');
  var btnSpinner = document.getElementById('btnSpinner');

  btnSubmit.disabled = true;
  if (btnText) btnText.textContent = 'Authenticating...';
  if (btnSpinner) btnSpinner.style.display = 'block';

  // Network authentication simulation
  setTimeout(function () {
    showAlert('Authentication successful! Redirecting to Admin Dashboard...', true);

    setTimeout(function () {
      window.location.href = 'admin_dashboard.html';
    }, 800);
  }, 750);
}

document.addEventListener('DOMContentLoaded', function () {
  
  // Password Show / Hide toggle
  var togglePwdBtn = document.getElementById('togglePwdBtn');
  var passwordInput = document.getElementById('alPassword');

  if (togglePwdBtn && passwordInput) {
    togglePwdBtn.addEventListener('click', function () {
      var isPassword = (passwordInput.type === 'password');
      passwordInput.type = isPassword ? 'text' : 'password';
      togglePwdBtn.textContent = isPassword ? '🔒' : '👁';
      togglePwdBtn.title = isPassword ? 'Hide password' : 'Show password';
    });
  }

});
