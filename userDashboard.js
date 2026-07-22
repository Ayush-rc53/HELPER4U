/* ============================================
   HELPER4U — Household User Dashboard
   ============================================ */

async function renderUserDashboard() {
  const container = document.getElementById('page-content');
  if (!container) return;

  container.className = 'page-content';
  
  const user = auth.getUser();
  const bookings = store.getAll('bookings').filter(b => b.userId === user.id);
  const activeBookings = bookings.filter(b => b.status === 'active');
  const pendingBookings = bookings.filter(b => b.status === 'pending');
  const completedBookings = bookings.filter(b => b.status === 'completed');

  const totalSpent = bookings
    .filter(b => b.status !== 'cancelled')
    .reduce((sum, b) => sum + (b.totalAmount || 0), 0);

  // Render HTML structure
  container.innerHTML = `
    <div class="main-content" style="max-width: var(--container-max); margin: 0 auto; padding: 40px 24px;">
      <div class="dashboard-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px; flex-wrap: wrap; gap: 16px;">
        <div>
          <h1 style="font-size: 32px; font-weight: 800; color: var(--color-dark);">Hello, ${user.name} 👋</h1>
          <p style="color: var(--color-dark-400); margin-top: 4px;">Welcome back to your Household Dashboard. Manage your domestic assistance here.</p>
        </div>
        <div style="display: flex; gap: 12px;">
          <a href="#/browse" class="btn btn-primary">🔍 Find Helpers</a>
          <a href="#/my-bookings" class="btn btn-outline">📋 Manage Bookings</a>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="stats-grid" style="margin-bottom: 40px;">
        ${renderStatCard('📅', 'Total Bookings', bookings.length, null, null, 'primary')}
        ${renderStatCard('⚡', 'Active Subscriptions', activeBookings.length, null, null, 'green')}
        ${renderStatCard('⏳', 'Pending Requests', pendingBookings.length, null, null, 'warning')}
        ${renderStatCard('💰', 'Total Investment', `₹${totalSpent.toLocaleString()}`, null, null, 'blue')}
      </div>

      <div class="dashboard-grid">
        <!-- Left Panel: Current Bookings -->
        <div class="panel">
          <div class="panel-header">
            <h4>Active & Pending Help</h4>
            <a href="#/my-bookings" style="font-size: 13px; font-weight: 600; color: var(--color-primary);">View All Bookings →</a>
          </div>
          <div class="panel-body">
            ${activeBookings.length === 0 && pendingBookings.length === 0 ? `
              <div class="empty-state" style="padding: 40px 20px;">
                <div class="empty-icon">🧹</div>
                <h3>No active helper bookings</h3>
                <p>Need household assistance or childcare? Start looking for verified professionals.</p>
                <a href="#/browse" class="btn btn-primary btn-sm">Find Helpers Now</a>
              </div>
            ` : `
              <div style="display: flex; flex-direction: column; gap: 12px;">
                ${[...activeBookings, ...pendingBookings].map(b => renderBookingCard(b)).join('')}
              </div>
            `}
          </div>
        </div>

        <!-- Right Panel: Info / Profile Completeness -->
        <div style="display: flex; flex-direction: column; gap: 24px;">
          <!-- Trust Verification Callout -->
          <div class="card-glass" style="background: var(--gradient-trust); color: white; border: none; padding: 28px;">
            <div style="font-size: 32px; margin-bottom: 12px;">🛡️</div>
            <h4 style="color: white; font-size: 18px; margin-bottom: 8px;">Trust & Safety Guaranteed</h4>
            <p style="color: rgba(255,255,255,0.8); font-size: 13px; line-height: 1.6; margin-bottom: 16px;">
              Every helper on our platform is identity-verified and goes through background screening. Our support is available 24/7.
            </p>
            <a href="#/browse" class="btn btn-white btn-sm" style="color: var(--color-secondary-dark);">Hire Helpers Now</a>
          </div>

          <!-- Household Profile Summary -->
          <div class="panel">
            <div class="panel-header">
              <h4>Household Details</h4>
            </div>
            <div class="panel-body" style="padding: 20px;">
              <div style="display: flex; flex-direction: column; gap: 12px; font-size: 14px;">
                <div>
                  <strong style="color: var(--color-dark-600);">City:</strong>
                  <span style="color: var(--color-dark-500); margin-left: 8px;">${user.city || 'Not specified'}</span>
                </div>
                <div>
                  <strong style="color: var(--color-dark-600);">Address:</strong>
                  <span style="color: var(--color-dark-500); margin-left: 8px; display: block; margin-top: 4px; line-height: 1.4;">${user.address || 'No address added'}</span>
                </div>
                <div>
                  <strong style="color: var(--color-dark-600);">Contact:</strong>
                  <span style="color: var(--color-dark-500); margin-left: 8px;">${user.phone || '-'}</span>
                </div>
                <button class="btn btn-outline btn-sm w-full" style="margin-top: 8px;" onclick="editHouseholdProfile()">✏️ Edit Details</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function editHouseholdProfile() {
  const user = auth.getUser();
  Modal.show({
    title: 'Edit Household Profile',
    content: `
      <div class="form-group">
        <label class="form-label">Full Name</label>
        <input type="text" class="form-input" id="edit-user-name" value="${user.name}">
      </div>
      <div class="form-group">
        <label class="form-label">Phone Number</label>
        <input type="text" class="form-input" id="edit-user-phone" value="${user.phone || ''}">
      </div>
      <div class="form-group">
        <label class="form-label">City</label>
        <select class="form-input" id="edit-user-city">
          <option value="Mumbai" ${user.city === 'Mumbai' ? 'selected' : ''}>Mumbai</option>
          <option value="Delhi" ${user.city === 'Delhi' ? 'selected' : ''}>Delhi</option>
          <option value="Bangalore" ${user.city === 'Bangalore' ? 'selected' : ''}>Bangalore</option>
          <option value="Pune" ${user.city === 'Pune' ? 'selected' : ''}>Pune</option>
          <option value="Hyderabad" ${user.city === 'Hyderabad' ? 'selected' : ''}>Hyderabad</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Address</label>
        <textarea class="form-input" id="edit-user-address" rows="3">${user.address || ''}</textarea>
      </div>
    `,
    footer: `
      <button class="btn btn-ghost" onclick="Modal.close()">Cancel</button>
      <button class="btn btn-primary" onclick="saveHouseholdProfile()">Save Changes</button>
    `
  });
}

function saveHouseholdProfile() {
  const name = document.getElementById('edit-user-name').value.trim();
  const phone = document.getElementById('edit-user-phone').value.trim();
  const city = document.getElementById('edit-user-city').value;
  const address = document.getElementById('edit-user-address').value.trim();

  if (!name) { toast.error('Name is required'); return; }

  auth.updateProfile({ name, phone, city, address });
  Modal.close();
  toast.success('Household profile updated successfully');
  router.handleRoute();
}
