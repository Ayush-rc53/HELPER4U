/* ============================================
   HELPER4U — Admin Dashboard
   ============================================ */

async function renderAdminDashboard() {
  const container = document.getElementById('page-content');
  if (!container) return;

  container.className = 'page-content with-sidebar';
  
  const stats = store.getStats();

  container.innerHTML = `
    ${renderAdminSidebar()}
    
    <main class="main-content admin">
      <div class="dashboard-header" style="margin-bottom: 32px;">
        <h1 style="font-size: 28px; font-weight: 800; color: var(--color-dark);">Platform Overview Analytics</h1>
        <p style="color: var(--color-dark-400);">Monitor helper verifications, household bookings, support complaints, and performance.</p>
      </div>

      <!-- KPI stats grid -->
      <div class="stats-grid" style="margin-bottom: 40px;">
        ${renderStatCard('👥', 'Active Users', stats.totalUsers, 'Household accounts', 'up', 'primary')}
        ${renderStatCard('👷', 'Verified Helpers', `${stats.verifiedHelpers}/${stats.totalHelpers}`, 'Screening pass', 'up', 'green')}
        ${renderStatCard('📋', 'Total Bookings', stats.totalBookings, `${stats.activeBookings} active`, 'up', 'blue')}
        ${renderStatCard('💰', 'Completed Volume', `₹${stats.totalRevenue.toLocaleString()}`, `${stats.completionRate}% completion`, 'up', 'warning')}
      </div>

      <div class="dashboard-grid">
        <!-- SVG / CSS visual metrics -->
        <div class="panel">
          <div class="panel-header">
            <h4>Service Bookings Volume</h4>
          </div>
          <div class="panel-body">
            <div class="chart-container">
              <div class="bar-chart">
                <div class="bar" style="height: 40%;" data-tooltip="Maid bookings">
                  <span class="bar-value">${store.getAll('bookings').filter(b => b.serviceType === 'maid').length}</span>
                  <span class="bar-label">Maids</span>
                </div>
                <div class="bar" style="height: 70%;" data-tooltip="Nanny bookings">
                  <span class="bar-value">${store.getAll('bookings').filter(b => b.serviceType === 'nanny').length}</span>
                  <span class="bar-label">Nannies</span>
                </div>
                <div class="bar" style="height: 50%;" data-tooltip="Babysitter bookings">
                  <span class="bar-value">${store.getAll('bookings').filter(b => b.serviceType === 'babysitter').length}</span>
                  <span class="bar-label">Babysitters</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Recent activities feed -->
        <div class="panel">
          <div class="panel-header">
            <h4>Recent Alerts</h4>
          </div>
          <div class="panel-body no-padding">
            <div class="activity-feed" style="padding: 12px 20px;">
              <div class="activity-item">
                <div class="activity-icon" style="background:var(--color-warning-50); color:#b45309;">⚠️</div>
                <div class="activity-content">
                  <p><strong>${store.getAll('helpers').filter(h => !h.verified).length} helpers</strong> await background verification approval.</p>
                </div>
              </div>
              <div class="activity-item">
                <div class="activity-icon" style="background:var(--color-danger-50); color:var(--color-danger);">📢</div>
                <div class="activity-content">
                  <p><strong>${store.getAll('complaints').filter(c => c.status !== 'resolved').length} open complaints</strong> require dispute attention.</p>
                </div>
              </div>
              <div class="activity-item">
                <div class="activity-icon" style="background:var(--color-success-50); color:var(--color-success);">✨</div>
                <div class="activity-content">
                  <p>Platform service rating maintained at <strong>${stats.avgRating}★ average</strong>.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  `;
}
