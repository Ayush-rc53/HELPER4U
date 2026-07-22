/* ============================================
   HELPER4U — User's Booking History
   ============================================ */

let activeBookingsTab = 'all';

async function renderMyBookingsPage() {
  const container = document.getElementById('page-content');
  if (!container) return;

  container.className = 'page-content';
  
  renderBookingsTabHtml();
}

function renderBookingsTabHtml() {
  const container = document.getElementById('page-content');
  if (!container) return;

  const user = auth.getUser();
  const bookings = store.getAll('bookings').filter(b => b.userId === user.id);

  let filtered = bookings;
  if (activeBookingsTab !== 'all') {
    filtered = bookings.filter(b => b.status === activeBookingsTab);
  }

  // Count helper
  const counts = {
    all: bookings.length,
    active: bookings.filter(b => b.status === 'active').length,
    pending: bookings.filter(b => b.status === 'pending').length,
    completed: bookings.filter(b => b.status === 'completed').length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length
  };

  container.innerHTML = `
    <div class="container" style="padding: 40px var(--space-6);">
      <div style="margin-bottom: 32px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
        <div>
          <h1 style="font-size: 28px; font-weight: 800; color: var(--color-dark);">Your Bookings & Subscriptions</h1>
          <p style="color: var(--color-dark-400);">Track your requests, active services, and submit performance reviews.</p>
        </div>
        <button class="btn btn-outline-secondary" onclick="openComplaintModal()">📢 File Complaint / Dispute</button>
      </div>

      <!-- Tab selection -->
      <div class="tabs">
        <div class="tab ${activeBookingsTab === 'all' ? 'active' : ''}" onclick="setBookingsTab('all')">
          All Bookings <span class="tab-count">${counts.all}</span>
        </div>
        <div class="tab ${activeBookingsTab === 'active' ? 'active' : ''}" onclick="setBookingsTab('active')">
          Active <span class="tab-count">${counts.active}</span>
        </div>
        <div class="tab ${activeBookingsTab === 'pending' ? 'active' : ''}" onclick="setBookingsTab('pending')">
          Pending <span class="tab-count">${counts.pending}</span>
        </div>
        <div class="tab ${activeBookingsTab === 'completed' ? 'active' : ''}" onclick="setBookingsTab('completed')">
          Completed <span class="tab-count">${counts.completed}</span>
        </div>
        <div class="tab ${activeBookingsTab === 'cancelled' ? 'active' : ''}" onclick="setBookingsTab('cancelled')">
          Cancelled <span class="tab-count">${counts.cancelled}</span>
        </div>
      </div>

      <!-- Bookings list -->
      <div>
        ${filtered.length === 0 ? `
          <div class="empty-state" style="background: white; border-radius:16px; border:1px solid #e2e8f0; padding:60px 20px;">
            <div class="empty-icon">📋</div>
            <h3>No bookings found</h3>
            <p>There are no bookings under this status tab.</p>
          </div>
        ` : `
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: 20px;">
            ${filtered.map(b => renderBookingCard(b)).join('')}
          </div>
        `}
      </div>
    </div>
  `;
}

function setBookingsTab(tab) {
  activeBookingsTab = tab;
  renderBookingsTabHtml();
}

function openComplaintModal() {
  const user = auth.getUser();
  const bookings = store.getAll('bookings').filter(b => b.userId === user.id && b.status !== 'cancelled');

  if (bookings.length === 0) {
    toast.error('You do not have any valid bookings to file a complaint.');
    return;
  }

  Modal.show({
    title: 'File a Complaint / Dispute',
    content: `
      <div class="form-group">
        <label class="form-label">Related Booking</label>
        <select class="form-input" id="complaint-booking-id" required>
          ${bookings.map(b => {
            const helper = store.getById('helpers', b.helperId);
            return `<option value="${b.id}">${helper?.name || 'Helper'} - ${b.serviceType.toUpperCase()} (Starts: ${b.startDate})</option>`;
          }).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Subject</label>
        <input type="text" class="form-input" id="complaint-subject" placeholder="e.g. Sudden Absenteeism, Rough conduct" required>
      </div>
      <div class="form-group">
        <label class="form-label">Detailed Description</label>
        <textarea class="form-input" id="complaint-desc" rows="4" placeholder="Detail the timeline, concern, and replacement requirements..." required></textarea>
      </div>
    `,
    footer: `
      <button class="btn btn-ghost" onclick="Modal.close()">Cancel</button>
      <button class="btn btn-primary" onclick="submitComplaint()">Submit Complaint</button>
    `
  });
}

function submitComplaint() {
  const bookingId = document.getElementById('complaint-booking-id').value;
  const subject = document.getElementById('complaint-subject').value.trim();
  const description = document.getElementById('complaint-desc').value.trim();

  if (!subject) { toast.error('Subject is required'); return; }
  if (!description) { toast.error('Description is required'); return; }

  const newComplaint = store.create('complaints', {
    bookingId,
    userId: auth.getUserId(),
    subject,
    description,
    status: 'pending',
    adminResponse: ''
  });

  if (newComplaint) {
    Modal.close();
    toast.success('Your complaint has been submitted. Our admin team will investigate and respond within 24 hours.');
  } else {
    toast.error('Submission failed. Please try again.');
  }
}
