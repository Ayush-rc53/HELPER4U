/* ============================================
   HELPER4U — Helper Dashboard
   ============================================ */

async function renderHelperDashboard() {
  const container = document.getElementById('page-content');
  if (!container) return;

  container.className = 'page-content';
  
  const helper = auth.getUser();
  const jobs = store.getAll('bookings').filter(b => b.helperId === helper.id);
  const activeJobs = jobs.filter(b => b.status === 'active');
  const pendingRequests = jobs.filter(b => b.status === 'pending');
  const completedJobs = jobs.filter(b => b.status === 'completed');

  const totalEarnings = completedJobs.reduce((sum, b) => sum + (b.totalAmount || 0), 0);

  container.innerHTML = `
    <div class="main-content" style="max-width: var(--container-max); margin: 0 auto; padding: 40px 24px;">
      <!-- Verification Banner -->
      ${!helper.verified ? `
        <div class="card" style="background: var(--color-warning-50); border-color: var(--color-warning); margin-bottom: 32px; border-radius: 12px;">
          <div class="card-body" style="display:flex; align-items:center; gap:16px; flex-wrap:wrap;">
            <span style="font-size: 24px;">⚠️</span>
            <div style="flex:1;">
              <h5 style="color: #b45309; font-size: 14px; margin-bottom: 2px;">Profile Verification Pending</h5>
              <p style="color: #d97706; font-size: 12px; margin: 0;">Please upload your identity documentation (Aadhaar, Voter ID, etc.) for admin verification to start receiving jobs.</p>
            </div>
            <button class="btn btn-warning btn-sm" onclick="openVerificationUploadModal()" style="background: var(--color-warning); color: white;">Upload Documents</button>
          </div>
        </div>
      ` : `
        <div class="card" style="background: var(--color-success-50); border-color: var(--color-success); margin-bottom: 32px; border-radius: 12px;">
          <div class="card-body" style="display:flex; align-items:center; gap:16px;">
            <span style="font-size: 24px;">🛡️</span>
            <div>
              <h5 style="color: var(--color-success-600); font-size: 14px; margin-bottom: 2px;">Verified Companion Status</h5>
              <p style="color: var(--color-success); font-size: 12px; margin: 0;">Your background screening checks are verified. You are active in searches.</p>
            </div>
          </div>
        </div>
      `}

      <div class="dashboard-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px; flex-wrap: wrap; gap: 16px;">
        <div>
          <h1 style="font-size: 32px; font-weight: 800; color: var(--color-dark);">Hello, ${helper.name} 👋</h1>
          <p style="color: var(--color-dark-400); margin-top: 4px;">Welcome to your Service Panel. Manage requests, schedules, and earnings.</p>
        </div>
        <div style="display: flex; gap: 12px;">
          <a href="#/helper/jobs" class="btn btn-primary">📋 View Jobs</a>
          <a href="#/helper/availability" class="btn btn-outline">🕒 Set Availability</a>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="stats-grid" style="margin-bottom: 40px;">
        ${renderStatCard('🌟', 'Your Rating', `${helper.rating || 0}★`, `${helper.reviewCount || 0} Reviews`, 'up', 'primary')}
        ${renderStatCard('⚡', 'Active Contracts', activeJobs.length, null, null, 'green')}
        ${renderStatCard('⏳', 'New Requests', pendingRequests.length, null, null, 'warning')}
        ${renderStatCard('💰', 'Total Earnings (Phase 1)', `₹${totalEarnings.toLocaleString()}`, 'Estimated', 'up', 'blue')}
      </div>

      <div class="dashboard-grid">
        <!-- Left: Job Requests -->
        <div class="panel">
          <div class="panel-header">
            <h4>Pending Service Requests</h4>
            <a href="#/helper/jobs" style="font-size: 13px; font-weight: 600; color: var(--color-primary);">View All Jobs →</a>
          </div>
          <div class="panel-body">
            ${pendingRequests.length === 0 ? `
              <div class="empty-state" style="padding: 40px 20px;">
                <div class="empty-icon">🤝</div>
                <h3>No pending job requests</h3>
                <p>New booking requests from households will show up here. Make sure your availability is up to date.</p>
              </div>
            ` : `
              <div style="display: flex; flex-direction: column; gap: 12px;">
                ${pendingRequests.map(b => renderBookingCard(b)).join('')}
              </div>
            `}
          </div>
        </div>

        <!-- Right: Profile / Bio summary -->
        <div>
          <div class="panel">
            <div class="panel-header">
              <h4>Profile Summary</h4>
            </div>
            <div class="panel-body" style="padding: 20px;">
              <div style="display: flex; flex-direction: column; gap: 12px; font-size: 14px;">
                <div>
                  <strong style="color: var(--color-dark-600);">Category:</strong>
                  <span class="badge badge-primary" style="margin-left: 8px;">${helper.type.toUpperCase()}</span>
                </div>
                <div>
                  <strong style="color: var(--color-dark-600);">Experience:</strong>
                  <span style="color: var(--color-dark-500); margin-left: 8px;">${helper.experience} Years</span>
                </div>
                <div>
                  <strong style="color: var(--color-dark-600);">Hourly Rate:</strong>
                  <span style="color: var(--color-dark-500); margin-left: 8px;">₹${helper.pricing?.hourly}/hr</span>
                </div>
                <div>
                  <strong style="color: var(--color-dark-600);">Monthly Rate:</strong>
                  <span style="color: var(--color-dark-500); margin-left: 8px;">₹${(helper.pricing?.monthly || 0).toLocaleString()}/mo</span>
                </div>
                <div class="divider" style="margin: 8px 0;"></div>
                <div>
                  <strong style="color: var(--color-dark-600); display: block; margin-bottom: 4px;">Skills:</strong>
                  <div style="display:flex; flex-wrap:wrap; gap:4px;">
                    ${(helper.skills || []).map(s => `<span class="badge badge-outline" style="font-size: 10px;">${s}</span>`).join('')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function openVerificationUploadModal() {
  Modal.show({
    title: 'Upload Background Verification Documents',
    content: `
      <p style="font-size:13px; color: var(--color-dark-400); margin-bottom: 16px;">Please upload copies of Aadhaar Card, Police Verification Certificate, or Training Letters to secure the "Background Verified" badge.</p>
      
      <div class="form-group">
        <label class="form-label">Document Type</label>
        <select class="form-input" id="upload-doc-type">
          <option value="Aadhaar Card">Aadhaar Card</option>
          <option value="Police Verification">Police Verification Certificate</option>
          <option value="Experience Letters">Previous Household Experience Letters</option>
        </select>
      </div>

      <div class="form-group">
        <label class="form-label">Select File (Mock Upload)</label>
        <input type="file" class="form-input" id="upload-file-input" style="padding: 6px 12px;">
      </div>
    `,
    footer: `
      <button class="btn btn-ghost" onclick="Modal.close()">Cancel</button>
      <button class="btn btn-primary" onclick="submitMockVerification()">Upload File</button>
    `
  });
}

function submitMockVerification() {
  const type = document.getElementById('upload-doc-type').value;
  const file = document.getElementById('upload-file-input').value;

  if (!file) {
    toast.error('Please select a file to upload');
    return;
  }

  const helper = auth.getUser();
  const existingDocs = helper.documents || [];
  if (!existingDocs.includes(type)) {
    existingDocs.push(type);
  }

  // Update store and helper session
  auth.updateProfile({ documents: existingDocs });

  Modal.close();
  toast.success(`Document "${type}" uploaded successfully! Admin will review it shortly.`);
  router.handleRoute();
}
