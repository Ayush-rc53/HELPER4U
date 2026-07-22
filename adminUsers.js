/* ============================================
   HELPER4U — Admin User Management
   ============================================ */

async function renderAdminUsersPage() {
  const container = document.getElementById('page-content');
  if (!container) return;

  container.className = 'page-content with-sidebar';
  
  renderAdminUsersList();
}

function renderAdminUsersList() {
  const container = document.getElementById('page-content');
  const users = store.getAll('users').filter(u => u.role !== 'admin');

  const sidebarHtml = renderAdminSidebar();
  const mainHtml = `
    <main class="main-content admin">
      <div class="dashboard-header" style="margin-bottom: 32px;">
        <h1 style="font-size: 28px; font-weight: 800; color: var(--color-dark);">Household Accounts Database</h1>
        <p style="color: var(--color-dark-400);">Review registered family accounts, contact lists, and address details.</p>
      </div>

      <div class="table-container">
        <table class="table">
          <thead>
            <tr>
              <th>User Details</th>
              <th>Contact Phone</th>
              <th>City</th>
              <th>Registered Address</th>
              <th>Joined Date</th>
              <th style="text-align:right;">Actions</th>
            </tr>
          </thead>
          <tbody>
            ${users.length === 0 ? `
              <tr>
                <td colspan="6" style="text-align:center; padding:40px;">No household accounts registered.</td>
              </tr>
            ` : users.map(u => {
              const initials = auth.getInitials(u.name);
              const color = auth.getAvatarColor(u.name);
              return `
                <tr>
                  <td>
                    <div style="display:flex; align-items:center; gap:10px;">
                      <div class="avatar avatar-sm" style="background:${color};">${initials}</div>
                      <div>
                        <strong style="color:var(--color-dark); font-size:14px;">${u.name}</strong>
                        <div style="font-size:12px; color:var(--color-dark-400);">${u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style="font-size:13px; color:var(--color-dark-600);">${u.phone || '-'}</td>
                  <td style="font-size:13px; color:var(--color-dark-600);">${u.city || '-'}</td>
                  <td style="font-size:12px; color:var(--color-dark-500); max-width: 240px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${u.address || ''}">
                    ${u.address || '<span style="color:var(--color-dark-300);">No address added</span>'}
                  </td>
                  <td style="font-size:12px; color:var(--color-dark-400);">${formatDate(u.createdAt)}</td>
                  <td style="text-align:right;">
                    <button class="btn btn-outline btn-sm" onclick="viewUserHistory('${u.id}')">View History</button>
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

function viewUserHistory(userId) {
  const user = store.getById('users', userId);
  if (!user) return;

  const userBookings = store.getAll('bookings').filter(b => b.userId === userId);

  Modal.show({
    title: `Account History: ${user.name}`,
    size: 'lg',
    content: `
      <div style="margin-bottom: 20px;">
        <div style="display:flex; gap:12px; align-items:center; margin-bottom:12px;">
          <div class="avatar avatar-lg" style="background:${auth.getAvatarColor(user.name)};">${auth.getInitials(user.name)}</div>
          <div>
            <h4 style="margin:0; font-size:18px;">${user.name}</h4>
            <p style="margin:0; font-size:13px; color:var(--color-dark-400);">${user.email}</p>
          </div>
        </div>
        <div style="font-size:13px; color:var(--color-dark-500); margin-bottom:4px;">📍 Address: ${user.address || 'Not specified'}</div>
        <div style="font-size:13px; color:var(--color-dark-500);">📞 Phone: ${user.phone || '-'}</div>
      </div>

      <h5 style="margin-bottom: 12px; font-size: 14px;">Booking Subscriptions History (${userBookings.length})</h5>
      <div class="table-container" style="max-height: 250px; overflow-y:auto;">
        <table class="table">
          <thead>
            <tr>
              <th>Service</th>
              <th>Plan</th>
              <th>Timeline</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${userBookings.length === 0 ? `
              <tr>
                <td colspan="5" style="text-align:center; padding:20px; font-size:13px;">No bookings made yet.</td>
              </tr>
            ` : userBookings.map(b => `
              <tr>
                <td style="font-size:13px; font-weight:600;">${b.serviceType.toUpperCase()}</td>
                <td style="font-size:12px;">${b.plan}</td>
                <td style="font-size:12px;">${formatDateRange(b.startDate, b.endDate)}</td>
                <td style="font-size:13px; font-weight:600;">₹${(b.totalAmount || 0).toLocaleString()}</td>
                <td><span class="badge badge-outline" style="font-size:10px;">${b.status}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `,
    footer: `<button class="btn btn-primary" onclick="Modal.close()">Close Overview</button>`
  });
}
