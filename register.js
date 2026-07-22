/* ============================================
   HELPER4U — Registration Page
   ============================================ */

let registerStep = 1;
let registrationData = {};

async function renderRegisterPage() {
  const container = document.getElementById('page-content');
  if (!container) return;

  container.className = 'page-content';
  registerStep = 1;
  registrationData = {};
  
  renderCurrentRegisterStep();
}

function renderCurrentRegisterStep() {
  const container = document.getElementById('page-content');
  if (!container) return;

  let formHtml = '';
  
  if (registerStep === 1) {
    formHtml = `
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
            <div class="auth-visual-icon">🤝</div>
            <h2>Join Helper4U Today</h2>
            <p>Connect with professional helpers or find stable employment opportunities in your city.</p>
          </div>
        </div>
        <div class="auth-form-side">
          <div class="auth-form-container">
            <div style="text-align: center; margin-bottom: 32px;">
              <a href="#/" class="navbar-brand" style="justify-content: center; margin-bottom: 16px;">
                <div class="brand-icon">🏠</div>
                <span>Helper<span class="text-gradient">4U</span></span>
              </a>
              <h2>Create Your Account</h2>
              <p style="color: var(--color-dark-400); font-size: 14px;">Choose how you want to use the platform</p>
            </div>

            <div class="role-cards">
              <div class="role-card" id="role-user-card" onclick="selectRegisterRole('user')">
                <div class="role-icon">🏡</div>
                <h4>Household User</h4>
                <p style="font-size: 12px; color: var(--color-dark-400);">I want to browse and hire verified maids or nannies.</p>
              </div>
              <div class="role-card" id="role-helper-card" onclick="selectRegisterRole('helper')">
                <div class="role-icon">👷</div>
                <h4>Domestic Helper</h4>
                <p style="font-size: 12px; color: var(--color-dark-400);">I want to offer my services as a maid, babysitter, or nanny.</p>
              </div>
            </div>

            <div style="display: flex; justify-content: flex-end; margin-top: 24px;">
              <button class="btn btn-primary" onclick="proceedToStepTwo()" id="role-next-btn" disabled>Next Step →</button>
            </div>

            <div class="auth-footer">
              Already have an account? <a href="#/login">Sign In</a>
            </div>
          </div>
        </div>
      </div>
    `;
    container.innerHTML = formHtml;
  } else if (registerStep === 2) {
    const isHelper = registrationData.role === 'helper';
    formHtml = `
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
            <div class="auth-visual-icon">📝</div>
            <h2>Provide Your Details</h2>
            <p>We require authentic information to ensure trust, transparency, and verification on both sides.</p>
          </div>
        </div>
        <div class="auth-form-side">
          <div class="auth-form-container">
            <div style="text-align: center; margin-bottom: 24px;">
              <h2>Personal Information</h2>
              <p style="color: var(--color-dark-400); font-size: 14px;">Step 2 of ${isHelper ? '3' : '2'}</p>
            </div>

            <form id="register-form-step2" onsubmit="handleRegisterStep2(event)">
              <div class="form-group">
                <label class="form-label">Full Name</label>
                <input type="text" class="form-input" id="reg-name" placeholder="John Doe" required>
              </div>

              <div class="form-group">
                <label class="form-label">Email Address</label>
                <input type="email" class="form-input" id="reg-email" placeholder="john@example.com" required>
              </div>

              <div class="form-group">
                <label class="form-label">Password</label>
                <input type="password" class="form-input" id="reg-password" placeholder="••••••••" required>
              </div>

              <div class="form-group">
                <label class="form-label">Phone Number</label>
                <input type="tel" class="form-input" id="reg-phone" placeholder="+91 XXXXX XXXXX" required>
              </div>

              <div class="form-group">
                <label class="form-label">City</label>
                <select class="form-input" id="reg-city" required>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Bangalore">Bangalore</option>
                  <option value="Pune">Pune</option>
                  <option value="Hyderabad">Hyderabad</option>
                </select>
              </div>

              ${!isHelper ? `
                <div class="form-group">
                  <label class="form-label">Household Address</label>
                  <textarea class="form-input" id="reg-address" placeholder="Apartment / House details, Area, Landmark" required rows="3"></textarea>
                </div>
              ` : ''}

              <div style="display: flex; justify-content: space-between; margin-top: 24px;">
                <button type="button" class="btn btn-ghost" onclick="goBackToStepOne()">← Back</button>
                <button type="submit" class="btn btn-primary">${isHelper ? 'Next Step →' : 'Complete Signup'}</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
    container.innerHTML = formHtml;
  } else if (registerStep === 3) {
    formHtml = `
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
            <div class="auth-visual-icon">💼</div>
            <h2>Helper Preferences</h2>
            <p>Provide your service details and pricing to attract booking requests from households.</p>
          </div>
        </div>
        <div class="auth-form-side">
          <div class="auth-form-container" style="max-width: 500px;">
            <div style="text-align: center; margin-bottom: 24px;">
              <h2>Service Preferences</h2>
              <p style="color: var(--color-dark-400); font-size: 14px;">Step 3 of 3</p>
            </div>

            <form id="register-form-step3" onsubmit="handleRegisterStep3(event)">
              <div class="form-group">
                <label class="form-label">Service Type</label>
                <select class="form-input" id="reg-type" required>
                  <option value="maid">🧹 House Maid</option>
                  <option value="babysitter">👶 Babysitter</option>
                  <option value="nanny">👩‍👧‍👦 Professional Nanny</option>
                </select>
              </div>

              <div class="form-group">
                <label class="form-label">Experience (Years)</label>
                <input type="number" class="form-input" id="reg-experience" min="0" placeholder="e.g. 5" required>
              </div>

              <div class="form-group">
                <label class="form-label">Skills (Comma separated)</label>
                <input type="text" class="form-input" id="reg-skills" placeholder="e.g. Cleaning, Cooking, First Aid" required>
              </div>

              <div class="form-group">
                <label class="form-label">Self Bio</label>
                <textarea class="form-input" id="reg-bio" placeholder="Tell households about your background, values, and work style..." rows="3" required></textarea>
              </div>

              <h5 style="margin-bottom: 12px; margin-top: 16px; font-size: 14px;">Pricing Structure (₹)</h5>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Hourly Rate</label>
                  <input type="number" class="form-input" id="reg-hourly" value="250" required>
                </div>
                <div class="form-group">
                  <label class="form-label">Monthly Rate</label>
                  <input type="number" class="form-input" id="reg-monthly" value="8000" required>
                </div>
              </div>

              <div style="display: flex; justify-content: space-between; margin-top: 24px;">
                <button type="button" class="btn btn-ghost" onclick="goBackToStepTwo()">← Back</button>
                <button type="submit" class="btn btn-primary">Submit Profile</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
    container.innerHTML = formHtml;
  }
}

function selectRegisterRole(role) {
  registrationData.role = role;
  document.getElementById('role-user-card').classList.toggle('selected', role === 'user');
  document.getElementById('role-helper-card').classList.toggle('selected', role === 'helper');
  document.getElementById('role-next-btn').removeAttribute('disabled');
}

function proceedToStepTwo() {
  registerStep = 2;
  renderCurrentRegisterStep();
}

function goBackToStepOne() {
  registerStep = 1;
  renderCurrentRegisterStep();
}

function goBackToStepTwo() {
  registerStep = 2;
  renderCurrentRegisterStep();
}

function handleRegisterStep2(event) {
  event.preventDefault();
  registrationData.name = document.getElementById('reg-name').value.trim();
  registrationData.email = document.getElementById('reg-email').value.trim();
  registrationData.password = document.getElementById('reg-password').value;
  registrationData.phone = document.getElementById('reg-phone').value.trim();
  registrationData.city = document.getElementById('reg-city').value;
  
  if (registrationData.role === 'user') {
    registrationData.address = document.getElementById('reg-address').value.trim();
    // Complete registration
    completeRegistration();
  } else {
    // Proceed to Step 3
    registerStep = 3;
    renderCurrentRegisterStep();
  }
}

function handleRegisterStep3(event) {
  event.preventDefault();
  registrationData.serviceType = document.getElementById('reg-type').value;
  registrationData.experience = parseInt(document.getElementById('reg-experience').value);
  registrationData.skills = document.getElementById('reg-skills').value.split(',').map(s => s.trim()).filter(Boolean);
  registrationData.bio = document.getElementById('reg-bio').value.trim();
  registrationData.hourlyRate = parseInt(document.getElementById('reg-hourly').value);
  registrationData.monthlyRate = parseInt(document.getElementById('reg-monthly').value);
  registrationData.yearlyRate = registrationData.monthlyRate * 11; // auto-derived

  completeRegistration();
}

function completeRegistration() {
  const result = auth.register(registrationData);
  if (result.success) {
    toast.success('Registration successful! Welcome to Helper4U.');
    if (result.user.role === 'helper') {
      router.navigate('/helper/dashboard');
    } else {
      router.navigate('/dashboard');
    }
  } else {
    toast.error(result.message || 'Registration failed');
  }
}
