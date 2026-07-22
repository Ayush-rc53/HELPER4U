/* ============================================
   HELPER4U — Admin Complaints & Dispute Resolution
   ============================================ */

async function renderAdminComplaintsPage() {
  const container = document.getElementById('page-content');
  if (!container) return;

  container.className = 'page-content with-sidebar';
  
  renderAdminComplaintsList();
}

function renderAdminComplaintsList() {
  const container = document.getElementById('page-content');
  const complaints = store.getAll('complaints');

  const statusColors = {
    pending: 'badge-warning',
    'in-progress': 'badge-primary',
    resolved: 'badge-success'
  };

  const sidebarHtml = renderAdminSidebar();
  const mainHtml = `
    <main class="main-content admin">
      <div class="dashboard-header" style="margin-bottom: 32px;">
        <h1 style="font-size: 28px; font-weight: 800; color: var(--color-dark);">Dispute Center & Complaints</h1>
        <p style="color: var(--color-dark-400);">Investigate client concerns, communicate resolution guidelines, and manage performance flags.</p>
      </div>

      <div class="table-container">
        <table class="table">
          <thead>
            <tr>
              <th>Complaint Details</th>
              <th>Household User</th>
              <th>Assigned Helper</th>
              <th>Filed Date</th>
              <th>Status</th>
              <th style="text-align:right;">Actions</th>
            </tr>
          </thead>
          <tbody>
            ${complaints.length === 0 ? `
              <tr>
                <td colspan="6" style="text-align:center; padding:40px;">No complaints filed on the platform.</td>
              </tr>
            ` : complaints.map(c => {
              const user = store.getById('users', c.userId);
              const booking = store.getById('bookings', c.bookingId);
              const helper = booking ? store.getById('helpers', booking.helperId) : null;
              return `
                <tr>
                  <td>
                    <strong style="color:var(--color-dark); font-size:14px; display:block; margin-bottom:2px;">${c.subject}</strong>
                    <p style="font-size:12px; color:var(--color-dark-400); margin:0; max-width:320px; text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">${c.description}</p>
                  </td>
                  <td style="font-size:13px; color:var(--color-dark-600);">${user?.name || 'Unknown'}</td>
                  <td style="font-size:13px; color:var(--color-dark-600);">${helper?.name || 'Unknown'}</td>
                  <td style="font-size:12px; color:var(--color-dark-400);">${formatDate(c.createdAt)}</td>
                  <td>
                    <span class="badge ${statusColors[c.status]}">${c.status.toUpperCase()}</span>
                  </td>
                  <td style="text-align:right;">
                    <button class="btn btn-primary btn-sm" onclick="reviewComplaintDetail('${c.id}')">Investigate</button>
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

function reviewComplaintDetail(complaintId) {
  const comp = store.getById('complaints', complaintId);
  if (!comp) return;

  const user = store.getById('users', comp.userId);
  const booking = store.getById('bookings', comp.bookingId);
  const helper = booking ? store.getById('helpers', booking.helperId) : null;

  Modal.show({
    title: 'Dispute Investigation Panel',
    size: 'lg',
    content: `
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px; margin-bottom:20px; background:#f8fafc; border-radius:12px; padding:16px; border:1px solid #e2e8f0; font-size:13px;">
        <div>
          <strong style="color:var(--color-dark-600);">Household Filer:</strong>
          <div style="margin-top:2px; font-weight:600; color:var(--color-dark-700);">${user?.name || 'Unknown'} (${user?.phone || ''})</div>
        </div>
        <div>
          <strong style="color:var(--color-dark-600);">Helper In Question:</strong>
          <div style="margin-top:2px; font-weight:600; color:var(--color-dark-700);">${helper?.name || 'Unknown'} (${helper?.type.toUpperCase()})</div>
        </div>
      </div>

      <div style="margin-bottom:20px;">
        <h5 style="font-size:14px; margin-bottom:8px; color:var(--color-dark-700);">Subject: <span style="font-weight:normal; color:#475569;">${comp.subject}</span></h5>
        <div style="padding:16px; background:#fffbeb; border-left:4px solid var(--color-warning); border-radius:4px; font-size:13px; color:#b45309; line-height:1.5;">
          ${comp.description}
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Dispute Status</label>
        <select class="form-input" id="investigate-status">
          <option value="pending" ${comp.status === 'pending' ? 'selected' : ''}>Pending Filer Review</option>
          <option value="in-progress" ${comp.status === 'in-progress' ? 'selected' : ''}>In Progress (Investigation)</option>
          <option value="resolved" ${comp.status === 'resolved' ? 'selected' : ''}>Resolved (Close Case)</option>
        </select>
      </div>

      <div class="form-group">
        <label class="form-label">Official Resolution Note</label>
        <textarea class="form-input" id="investigate-response" rows="4" placeholder="Draft a resolution notice for the household user..." required>${comp.adminResponse || ''}</textarea>
      </div>
    `,
    footer: `
      <button class="btn btn-ghost" onclick="Modal.close()">Cancel</button>
      <button class="btn btn-primary" onclick="saveComplaintInvestigation('${comp.id}')">Submit Resolution</button>
    `
  });
}

function saveComplaintInvestigation(id) {
  const status = document.getElementById('investigate-status').value;
  const adminResponse = document.getElementById('investigate-response').value.trim();

  if (!adminResponse) {
    toast.error('Resolution note is required to update cases.');
    return;
  }

  store.update('complaints', id, { status, adminResponse });
  Modal.close();
  toast.success('Dispute case notes updated and resolution logged.');
  renderAdminComplaintsList();
}
