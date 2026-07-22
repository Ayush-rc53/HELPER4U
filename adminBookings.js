/* ============================================
   HELPER4U — Admin Booking Management
   ============================================ */

async function renderAdminBookingsPage() {
  const container = document.getElementById('page-content');
  if (!container) return;

  container.className = 'page-content with-sidebar';
  
  renderAdminBookingsList();
}

function renderAdminBookingsList() {
  const container = document.getElementById('page-content');
  const bookings = store.getAll('bookings');

  const statusColors = {
    pending: 'badge-warning',
    active: 'badge-success',
    completed: 'badge-secondary',
    cancelled: 'badge-danger'
  };

  const sidebarHtml = renderAdminSidebar();
  const mainHtml = `
    <main class="main-content admin">
      <div class="dashboard-header" style="margin-bottom: 32px;">
        <h1 style="font-size: 28px; font-weight: 800; color: var(--color-dark);">Platform Bookings & Subscriptions</h1>
        <p style="color: var(--color-dark-400);">Oversee scheduling details, active services contract parameters, and cancellation reports.</p>
      </div>

      <div class="table-container">
        <table class="table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Household Employer</th>
              <th>Helper Assigned</th>
              <th>Service Details</th>
              <th>Timeline</th>
              <th>Amount</th>
              <th>Status</th>
              <th style="text-align:right;">Actions</th>
            </tr>
          </thead>
          <tbody>
            ${bookings.length === 0 ? `
              <tr>
                <td colspan="8" style="text-align:center; padding:40px;">No bookings found on the platform.</td>
              </tr>
            ` : bookings.map(b => {
              const helper = store.getById('helpers', b.helperId);
              const user = store.getById('users', b.userId);
              return `
                <tr>
                  <td style="font-family:monospace; font-size:12px; font-weight:700;">${b.id.substring(3, 10).toUpperCase()}</td>
                  <td>
                    <strong style="color:var(--color-dark); font-size:13px;">${user?.name || 'Unknown'}</strong>
                    <div style="font-size:11px; color:var(--color-dark-400);">${user?.phone || ''}</div>
                  </td>
                  <td>
                    <strong style="color:var(--color-dark); font-size:13px;">${helper?.name || 'Unknown'}</strong>
                    <div style="font-size:11px; color:var(--color-dark-400);">${helper?.type.toUpperCase()}</div>
                  </td>
                  <td>
                    <span style="font-size:12px; font-weight:600; color:var(--color-dark-700);">${b.serviceType.toUpperCase()}</span>
                    <div style="font-size:11px; color:var(--color-dark-400);">${b.plan.toUpperCase()} subscription</div>
                  </td>
                  <td style="font-size:12px; color:var(--color-dark-600);">${formatDateRange(b.startDate, b.endDate)}</td>
                  <td style="font-weight:700; color:var(--color-dark-700); font-size:13px;">₹${(b.totalAmount || 0).toLocaleString()}</td>
                  <td>
                    <span class="badge ${statusColors[b.status]}">${b.status.toUpperCase()}</span>
                  </td>
                  <td style="text-align:right;">
                    ${b.status === 'active' || b.status === 'pending' ? `
                      <button class="btn btn-danger btn-sm" onclick="adminCancelBooking('${b.id}')">Cancel</button>
                    ` : '-'}
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </main>
  `;

  container.innerHTML = sidebarHtml + mainHtml;
}

async function adminCancelBooking(id) {
  const confirmed = await Modal.confirm({
    title: 'Cancel Booking Subscription',
    message: 'Are you sure you want to cancel this booking/subscription contract? This will immediately stop the scheduled services.',
    confirmText: 'Yes, Cancel',
    type: 'danger'
  });

  if (confirmed) {
    store.update('bookings', id, { status: 'cancelled' });
    toast.success('Booking cancelled by administrator');
    renderAdminBookingsList();
  }
}
