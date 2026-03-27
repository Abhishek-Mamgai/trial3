/* =============================================
   FoodConnect — Authentication Page Logic
   Login/signup toggle, role selector, password strength
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  const loginTab = document.getElementById('loginTab');
  const signupTab = document.getElementById('signupTab');
  const authTitle = document.getElementById('authTitle');
  const authSubtitle = document.getElementById('authSubtitle');
  const roleGroup = document.getElementById('roleGroup');
  const nameGroup = document.getElementById('nameGroup');
  const loginOptions = document.getElementById('loginOptions');
  const authSubmitBtn = document.getElementById('authSubmitBtn');
  const authFooter = document.getElementById('authFooter');
  const switchToSignup = document.getElementById('switchToSignup');
  const passwordInput = document.getElementById('password');
  const passwordStrength = document.getElementById('passwordStrength');
  const loginForm = document.getElementById('loginForm');

  let isLoginMode = true;

  function setMode(login) {
    isLoginMode = login;

    if (login) {
      loginTab.classList.add('active');
      signupTab.classList.remove('active');
      authTitle.textContent = 'Welcome Back';
      authSubtitle.textContent = 'Sign in to continue your impact';
      roleGroup.style.display = 'none';
      nameGroup.style.display = 'none';
      loginOptions.style.display = 'flex';
      passwordStrength.style.display = 'none';
      authSubmitBtn.textContent = 'Sign In';
      authFooter.innerHTML = 'Don\'t have an account? <a href="#" id="switchToSignup">Create one</a>';
      passwordInput.setAttribute('autocomplete', 'current-password');
    } else {
      signupTab.classList.add('active');
      loginTab.classList.remove('active');
      authTitle.textContent = 'Create Account';
      authSubtitle.textContent = 'Choose your role and join the movement';
      roleGroup.style.display = 'block';
      nameGroup.style.display = 'block';
      loginOptions.style.display = 'none';
      passwordStrength.style.display = 'flex';
      authSubmitBtn.textContent = 'Create Account';
      authFooter.innerHTML = 'Already have an account? <a href="#" id="switchToLogin">Sign in</a>';
      passwordInput.setAttribute('autocomplete', 'new-password');
    }

    // Re-bind switch links
    bindSwitchLinks();
  }

  function bindSwitchLinks() {
    const toSignup = document.getElementById('switchToSignup');
    const toLogin = document.getElementById('switchToLogin');
    if (toSignup) toSignup.addEventListener('click', (e) => { e.preventDefault(); setMode(false); });
    if (toLogin) toLogin.addEventListener('click', (e) => { e.preventDefault(); setMode(true); });
  }

  // Tab clicks
  if (loginTab) loginTab.addEventListener('click', () => setMode(true));
  if (signupTab) signupTab.addEventListener('click', () => setMode(false));

  // Initial bind
  bindSwitchLinks();

  /* ---------- Role selector ---------- */
  const roleOptions = document.querySelectorAll('.role-option');
  roleOptions.forEach(option => {
    option.addEventListener('click', () => {
      roleOptions.forEach(o => o.classList.remove('selected'));
      option.classList.add('selected');
      option.querySelector('input').checked = true;
    });
  });

  /* ---------- Password strength meter ---------- */
  if (passwordInput) {
    passwordInput.addEventListener('input', () => {
      if (isLoginMode) return;

      const val = passwordInput.value;
      let strength = 0;
      if (val.length >= 6) strength++;
      if (val.length >= 10) strength++;
      if (/[A-Z]/.test(val) && /[a-z]/.test(val)) strength++;
      if (/[0-9!@#$%^&*]/.test(val)) strength++;

      const bars = passwordStrength.querySelectorAll('.strength-bar');
      const levels = ['weak', 'weak', 'medium', 'strong'];

      bars.forEach((bar, i) => {
        bar.classList.remove('active', 'weak', 'medium', 'strong');
        if (i < strength) {
          bar.classList.add('active', levels[Math.min(strength - 1, 3)]);
        }
      });
    });
  }

  /* ---------- Form submission (simulated) ---------- */
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const btn = authSubmitBtn;
      const originalText = btn.textContent;
      btn.textContent = isLoginMode ? 'Signing in...' : 'Creating account...';
      btn.style.opacity = '0.7';
      btn.disabled = true;

      setTimeout(() => {
        // Simulate success — redirect to dashboard
        if (!isLoginMode) {
          const selectedRole = document.querySelector('.role-option.selected input');
          if (selectedRole) {
            localStorage.setItem('fc_role', selectedRole.value);
          }
        }
        localStorage.setItem('fc_loggedin', 'true');
        window.location.href = 'dashboard.html';
      }, 1200);
    });
  }

  /* ---------- Google button (simulated) ---------- */
  const googleBtn = document.getElementById('googleBtn');
  if (googleBtn) {
    googleBtn.addEventListener('click', () => {
      googleBtn.textContent = 'Connecting to Google...';
      googleBtn.style.opacity = '0.7';

      setTimeout(() => {
        localStorage.setItem('fc_loggedin', 'true');
        localStorage.setItem('fc_role', 'donor');
        window.location.href = 'dashboard.html';
      }, 1500);
    });
  }

});
