/* ============================================
   HELPER4U — Login Page
   ============================================ */

async function renderLoginPage() {
  const container = document.getElementById('page-content');
  if (!container) return;

  container.className = 'page-content';
  
  container.innerHTML = `
    <div class="auth-page">
      <div class="auth-visual">
        <div class="mesh-bg">
          <div class="mesh-blob primary"></div>
          <div class="mesh-blob secondary"></div>
          <div class="mesh-blob accent"></div>
        </div>
        <div class="auth-interior-bg"></div>
        <div class="auth-blob auth-blob-1 morph-blob"></div>
        <div class="auth-blob auth-blob-2 morph-blob"></div>
        <div class="auth-visual-content">
          <div class="auth-visual-icon">🏠</div>
          <h2>Welcome Back to Helper4U</h2>
          <p>Log in to manage bookings, check verification status, or schedule domestic helpers.</p>
        </div>
      </div>
      <div class="auth-form-side">
        <div class="auth-form-container">
          <div style="text-align: center; margin-bottom: 24px;">
            <a href="#/" class="navbar-brand" style="justify-content: center; margin-bottom: 16px;">
              <div class="brand-icon">🏠</div>
              <span>Helper<span class="text-gradient">4U</span></span>
            </a>
            <h2>Sign In</h2>
            <p style="color: var(--color-dark-400); font-size: 14px;">Select your role and enter credentials to continue</p>
          </div>

          <form id="login-form" class="auth-form" onsubmit="handleLoginSubmit(event)">
            <div class="form-group">
              <label class="form-label">Role</label>
              <select class="form-input" id="login-role" required onchange="prefillCredentials()">
                <option value="user">Household / User</option>
                <option value="helper">Helper (Maid/Nanny/Babysitter)</option>
                <option value="admin">System Administrator</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Email Address</label>
              <input type="email" class="form-input" id="login-email" placeholder="email@example.com" required>
            </div>

            <div class="form-group">
              <label class="form-label">Password</label>
              <input type="password" class="form-input" id="login-password" placeholder="••••••••" required>
            </div>

            <button type="submit" class="btn btn-primary w-full" style="margin-top: 16px;">Sign In</button>
          </form>

          <div style="margin-top: 24px; padding: 16px; background: var(--color-bg-alt); border-radius: 12px; border: 1px solid var(--color-dark-100);">
            <h5 style="font-size: 13px; font-weight: 600; margin-bottom: 8px; color: var(--color-dark-700);">🔑 Demo Credentials:</h5>
            <div style="display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: var(--color-dark-500);">
              <div><strong>User:</strong> priya@example.com / user123</div>
              <div><strong>Helper:</strong> sunita@example.com / helper123</div>
              <div><strong>Admin:</strong> admin@helper4u.com / admin123</div>
            </div>
          </div>

          <div class="auth-footer">
            Don't have an account? <a href="#/register">Create Account</a>
          </div>
        </div>
      </div>
    </div>
  `;

  // Init default prefill
  prefillCredentials();
}

function prefillCredentials() {
  const role = document.getElementById('login-role').value;
  const emailInput = document.getElementById('login-email');
  const passwordInput = document.getElementById('login-password');

  if (role === 'user') {
    emailInput.value = 'priya@example.com';
    passwordInput.value = 'user123';
  } else if (role === 'helper') {
    emailInput.value = 'sunita@example.com';
    passwordInput.value = 'helper123';
  } else if (role === 'admin') {
    emailInput.value = 'admin@helper4u.com';
    passwordInput.value = 'admin123';
  }
}

function handleLoginSubmit(event) {
  event.preventDefault();
  const role = document.getElementById('login-role').value;
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;

  const result = auth.login(email, password, role);

  if (result.success) {
    toast.success(`Welcome back, ${result.user.name}!`);
    if (result.user.role === 'admin') {
      router.navigate('/admin/dashboard');
    } else if (result.user.role === 'helper') {
      router.navigate('/helper/dashboard');
    } else {
      router.navigate('/dashboard');
    }
  } else {
    toast.error(result.message || 'Login failed. Please check credentials.');
  }
}
