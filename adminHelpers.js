/* ============================================
   HELPER4U — Admin Helper Verification
   ============================================ */

let helperAdminFilter = 'all';

async function renderAdminHelpersPage() {
  const container = document.getElementById('page-content');
  if (!container) return;

  container.className = 'page-content with-sidebar';
  
  renderAdminHelpersList();
}

function renderAdminHelpersList() {
  const container = document.getElementById('page-content');
  const mainEl = container.querySelector('.main-content');

  const helpers = store.getAll('helpers');
  let filtered = helpers;

  if (helperAdminFilter === 'pending') {
    filtered = helpers.filter(h => !h.verified);
  } else if (helperAdminFilter === 'verified') {
    filtered = helpers.filter(h => h.verified);
  }

  const sidebarHtml = renderAdminSidebar();
  const mainHtml = `
    <main class="main-content admin">
      <div class="dashboard-header" style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 32px; flex-wrap:wrap; gap:16px;">
        <div>
          <h1 style="font-size: 28px; font-weight: 800; color: var(--color-dark);">Helper Profiles & Verification</h1>
          <p style="color: var(--color-dark-400);">Review credentials, uploaded identity files, and verify background check records.</p>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="pill ${helperAdminFilter === 'all' ? 'active' : ''}" onclick="setAdminHelperFilter('all')">All (${helpers.length})</button>
          <button class="pill ${helperAdminFilter === 'pending' ? 'active' : ''}" onclick="setAdminHelperFilter('pending')">Pending (${helpers.filter(h => !h.verified).length})</button>
          <button class="pill ${helperAdminFilter === 'verified' ? 'active' : ''}" onclick="setAdminHelperFilter('verified')">Verified (${helpers.filter(h => h.verified).length})</button>
        </div>
      </div>

      <div class="table-container">
        <table class="table">
          <thead>
            <tr>
              <th>Helper Details</th>
              <th>Service / Exp</th>
              <th>Location</th>
              <th>Verification Docs</th>
              <th>Status</th>
              <th style="text-align:right;">Actions</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.length === 0 ? `
              <tr>
                <td colspan="6" style="text-align:center; padding:40px;">No helpers found in this filter list.</td>
              </tr>
            ` : filtered.map(h => {
              const initials = auth.getInitials(h.name);
              const color = auth.getAvatarColor(h.name);
              return `
                <tr>
                  <td>
                    <div style="display:flex; align-items:center; gap:10px;">
                      <div class="avatar avatar-sm" style="background:${color};">${initials}</div>
                      <div>
                        <strong style="color: var(--color-dark); font-size:14px;">${h.name}</strong>
                        <div style="font-size:12px; color: var(--color-dark-400);">${h.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span style="font-size:13px; font-weight:600; color: var(--color-dark-700);">${h.type.toUpperCase()}</span>
                    <div style="font-size:11px; color: var(--color-dark-400);">${h.experience} Yrs Experience</div>
                  </td>
                  <td style="font-size:13px; color: var(--color-dark-600);">${h.city}</td>
                  <td>
                    ${h.documents && h.documents.length > 0 ? `
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        ${h.documents.map(doc => `<span style="font-size:11px; color:var(--color-secondary-dark); cursor:pointer; text-decoration:underline;" onclick="viewHelperDocument('${doc}', '${h.name}')">📄 ${doc}</span>`).join('')}
                      </div>
                    ` : '<span style="font-size:12px; color:var(--color-danger);">⚠️ No Docs Uploaded</span>'}
                  </td>
                  <td>
                    <span class="badge ${h.verified ? 'badge-success' : 'badge-warning'}">${h.verified ? '✓ Verified' : 'Pending'}</span>
                  </td>
                  <td style="text-align:right;">
                    ${!h.verified ? `
                      <button class="btn btn-success btn-sm" onclick="verifyHelperProfile('${h.id}')">Approve & Verify</button>
                    ` : `
                      <button class="btn btn-outline btn-sm" onclick="revokeHelperVerification('${h.id}')">Revoke Verification</button>
                    `}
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

function setAdminHelperFilter(filter) {
  helperAdminFilter = filter;
  renderAdminHelpersList();
}

function viewHelperDocument(doc, name) {
  Modal.show({
    title: `Document view: ${doc}`,
    content: `
      <div style="text-align:center; padding: 20px 0;">
        <div style="font-size: 48px; margin-bottom: 16px;">📄</div>
        <h5 style="margin-bottom:8px;">${doc} for ${name}</h5>
        <p style="font-size: 13px; color: var(--color-dark-400); max-width:400px; margin: 0 auto 20px;">This represents a mock background check document upload. In production, this opens a secure cloud storage file.</p>
        <div style="padding:16px; background:#f1f5f9; border-radius:8px; border:1px solid #cbd5e1; font-family:monospace; font-size:12px; text-align:left;">
          Document Checksum: SHA256-${Math.random().toString(36).substr(2, 9).toUpperCase()}
          Status: Checked against national criminal database records.
          Verdict: NO CONVICTIONS DETECTED.
        </div>
      </div>
    `,
    footer: `<button class="btn btn-primary" onclick="Modal.close()">Close Document</button>`
  });
}

function verifyHelperProfile(id) {
  store.update('helpers', id, { verified: true });
  toast.success('Helper background verified and profile active!');
  renderAdminHelpersList();
}

function revokeHelperVerification(id) {
  Modal.confirm({
    title: 'Revoke Verification',
    message: 'Are you sure you want to revoke the background verification status for this helper?',
    confirmText: 'Revoke',
    type: 'danger'
  }).then(confirmed => {
    if (confirmed) {
      store.update('helpers', id, { verified: false });
      toast.info('Verification status revoked');
      renderAdminHelpersList();
    }
  });
}
