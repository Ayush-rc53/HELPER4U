/* ============================================
   HELPER4U — Helper's Assigned Jobs & Requests
   ============================================ */

let activeHelperJobsTab = 'all';

async function renderHelperJobsPage() {
  const container = document.getElementById('page-content');
  if (!container) return;

  container.className = 'page-content';
  
  renderHelperJobsTabHtml();
}

function renderHelperJobsTabHtml() {
  const container = document.getElementById('page-content');
  if (!container) return;

  const helper = auth.getUser();
  const jobs = store.getAll('bookings').filter(b => b.helperId === helper.id);

  let filtered = jobs;
  if (activeHelperJobsTab !== 'all') {
    filtered = jobs.filter(b => b.status === activeHelperJobsTab);
  }

  const counts = {
    all: jobs.length,
    active: jobs.filter(b => b.status === 'active').length,
    pending: jobs.filter(b => b.status === 'pending').length,
    completed: jobs.filter(b => b.status === 'completed').length
  };

  container.innerHTML = `
    <div class="container" style="padding: 40px var(--space-6);">
      <div style="margin-bottom: 32px;">
        <h1 style="font-size: 28px; font-weight: 800; color: var(--color-dark);">Your Assigned Jobs & Requests</h1>
        <p style="color: var(--color-dark-400);">Accept, reject, or manage active subscriptions from household employers.</p>
      </div>

      <!-- Tab selection -->
      <div class="tabs">
        <div class="tab ${activeHelperJobsTab === 'all' ? 'active' : ''}" onclick="setHelperJobsTab('all')">
          All Requests <span class="tab-count">${counts.all}</span>
        </div>
        <div class="tab ${activeHelperJobsTab === 'active' ? 'active' : ''}" onclick="setHelperJobsTab('active')">
          Active <span class="tab-count">${counts.active}</span>
        </div>
        <div class="tab ${activeHelperJobsTab === 'pending' ? 'active' : ''}" onclick="setHelperJobsTab('pending')">
          Pending <span class="tab-count">${counts.pending}</span>
        </div>
        <div class="tab ${activeHelperJobsTab === 'completed' ? 'active' : ''}" onclick="setHelperJobsTab('completed')">
          Completed <span class="tab-count">${counts.completed}</span>
        </div>
      </div>

      <!-- Jobs list -->
      <div>
        ${filtered.length === 0 ? `
          <div class="empty-state" style="background: white; border-radius:16px; border:1px solid #e2e8f0; padding:60px 20px;">
            <div class="empty-icon">💼</div>
            <h3>No jobs found</h3>
            <p>There are no jobs under this status tab.</p>
          </div>
        ` : `
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: 20px;">
            ${filtered.map(b => renderHelperJobCard(b)).join('')}
          </div>
        `}
      </div>
    </div>
  `;
}

function setHelperJobsTab(tab) {
  activeHelperJobsTab = tab;
  renderHelperJobsTabHtml();
}

function renderHelperJobCard(booking) {
  const user = store.getById('users', booking.userId);
  const statusColors = {
    pending: 'badge-warning',
    active: 'badge-success',
    completed: 'badge-secondary',
    cancelled: 'badge-danger'
  };

  const employerName = user?.name || 'Unknown Household';
  const employerInitials = auth.getInitials(employerName);
  const employerColor = auth.getAvatarColor(employerName);

  return `
    <div class="card">
      <div class="card-body" style="padding: 20px;">
        <div style="display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 16px;">
          <div style="display: flex; align-items: center; gap: 12px;">
            <div class="avatar" style="background:${employerColor};">${employerInitials}</div>
            <div>
              <h5 style="font-size: 15px; margin-bottom: 2px;">${employerName}</h5>
              <span style="font-size: 12px; color: var(--color-dark-400);">📍 ${user?.city || 'City'}</span>
            </div>
          </div>
          <span class="badge ${statusColors[booking.status]}">${booking.status.toUpperCase()}</span>
        </div>

        <div style="background: var(--color-bg-alt); border-radius: 12px; padding: 12px; font-size: 13px; color: var(--color-dark-500); display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px;">
          <div style="display:flex; justify-content:space-between;">
            <span>Plan Chosen:</span>
            <strong style="color: var(--color-dark-700);">${booking.plan.toUpperCase()}</strong>
          </div>
          <div style="display:flex; justify-content:space-between;">
            <span>Period:</span>
            <strong style="color: var(--color-dark-700);">${formatDateRange(booking.startDate, booking.endDate)}</strong>
          </div>
          <div style="display:flex; justify-content:space-between;">
            <span>Earnings:</span>
            <strong style="color: var(--color-success-600);">₹${(booking.totalAmount || 0).toLocaleString()}</strong>
          </div>
        </div>

        ${booking.specialRequirements ? `
          <div style="margin-bottom:16px;">
            <div style="font-size:11px; font-weight:700; text-transform:uppercase; color: var(--color-dark-400); margin-bottom:4px;">Requirements:</div>
            <p style="font-size:12px; color: var(--color-dark-500); line-height:1.4; margin:0;">${booking.specialRequirements}</p>
          </div>
        ` : ''}

        ${booking.status === 'pending' ? `
          <div style="display: flex; gap: 8px; justify-content: flex-end;">
            <button class="btn btn-danger btn-sm" onclick="rejectBooking('${booking.id}')">Reject</button>
            <button class="btn btn-success btn-sm" onclick="acceptBooking('${booking.id}')">Accept</button>
          </div>
        ` : booking.status === 'active' ? `
          <div style="display: flex; gap: 8px; justify-content: flex-end;">
            <button class="btn btn-outline-secondary btn-sm" onclick="completeJob('${booking.id}')">🏁 Complete Job</button>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

async function completeJob(bookingId) {
  const confirmed = await Modal.confirm({
    title: 'Complete Contract',
    message: 'Are you sure you want to mark this household subscription job as completed?',
    confirmText: 'Mark Completed'
  });
  if (confirmed) {
    store.update('bookings', bookingId, { status: 'completed' });
    toast.success('Job contract successfully completed!');
    router.handleRoute();
  }
}
