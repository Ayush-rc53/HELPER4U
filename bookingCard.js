/* ============================================
   HELPER4U — Booking Card, Review Card,
   Filter Panel, Stats, Sidebar Components
   ============================================ */

// ---- Booking Card ----
function renderBookingCard(booking) {
  const helper = store.getById('helpers', booking.helperId);
  const user = store.getById('users', booking.userId);
  const statusColors = {
    pending: 'badge-warning',
    active: 'badge-success',
    completed: 'badge-secondary',
    cancelled: 'badge-danger'
  };
  const statusIcons = {
    pending: '⏳',
    active: '✅',
    completed: '🏁',
    cancelled: '❌'
  };
  const typeIcons = { maid: '🧹', babysitter: '👶', nanny: '👩‍👧‍👦' };

  const helperName = helper?.name || 'Unknown Helper';
  const helperInitials = auth.getInitials(helperName);
  const helperColor = auth.getAvatarColor(helperName);

  return `
    <div class="card" style="margin-bottom:12px;">
      <div class="card-body" style="padding:20px;">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:12px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="avatar" style="background:${helperColor};">${helperInitials}</div>
            <div>
              <h5 style="font-size:15px;margin-bottom:2px;">${helperName}</h5>
              <span style="font-size:12px;color:#64748b;">${typeIcons[booking.serviceType] || ''} ${booking.serviceType ? booking.serviceType.charAt(0).toUpperCase() + booking.serviceType.slice(1) : ''}</span>
            </div>
          </div>
          <span class="badge ${statusColors[booking.status]}">${statusIcons[booking.status]} ${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}</span>
        </div>
        
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;padding:12px 0;border-top:1px solid #f1f5f9;border-bottom:1px solid #f1f5f9;margin-bottom:12px;">
          <div>
            <div style="font-size:11px;color:#94a3b8;margin-bottom:2px;">Plan</div>
            <div style="font-size:13px;font-weight:600;color:#0f172a;">${booking.plan ? booking.plan.charAt(0).toUpperCase() + booking.plan.slice(1) : '-'}</div>
          </div>
          <div>
            <div style="font-size:11px;color:#94a3b8;margin-bottom:2px;">Duration</div>
            <div style="font-size:13px;font-weight:600;color:#0f172a;">${formatDateRange(booking.startDate, booking.endDate)}</div>
          </div>
          <div>
            <div style="font-size:11px;color:#94a3b8;margin-bottom:2px;">Amount</div>
            <div style="font-size:13px;font-weight:700;color:#0f172a;">₹${(booking.totalAmount || 0).toLocaleString()}</div>
          </div>
        </div>

        <div style="display:flex;gap:8px;justify-content:flex-end;">
          ${booking.status === 'pending' && auth.isUser() ? `
            <button class="btn btn-danger btn-sm" onclick="event.stopPropagation(); cancelBooking('${booking.id}')">Cancel</button>
          ` : ''}
          ${booking.status === 'pending' && auth.isHelper() ? `
            <button class="btn btn-danger btn-sm" onclick="event.stopPropagation(); rejectBooking('${booking.id}')">Reject</button>
            <button class="btn btn-success btn-sm" onclick="event.stopPropagation(); acceptBooking('${booking.id}')">Accept</button>
          ` : ''}
          ${booking.status === 'completed' && auth.isUser() ? `
            <button class="btn btn-outline btn-sm" onclick="event.stopPropagation(); openReviewModal('${booking.id}')">Leave Review</button>
          ` : ''}
          ${booking.status === 'active' && auth.isUser() ? `
            <button class="btn btn-outline btn-sm" onclick="event.stopPropagation(); cancelBooking('${booking.id}')">Cancel</button>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

// ---- Review Card ----
function renderReviewCard(review) {
  const user = store.getById('users', review.userId);
  const userName = user?.name || 'Anonymous';
  const initials = auth.getInitials(userName);
  const color = auth.getAvatarColor(userName);

  return `
    <div style="padding:20px 0;border-bottom:1px solid #f1f5f9;">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;">
        <div class="avatar avatar-sm" style="background:${color};font-size:12px;">${initials}</div>
        <div>
          <div style="font-size:14px;font-weight:600;color:#0f172a;">${userName}</div>
          <div style="font-size:12px;color:#94a3b8;">${formatDate(review.createdAt)}</div>
        </div>
        <div style="margin-left:auto;">${renderStars(review.rating)}</div>
      </div>
      <p style="font-size:14px;color:#475569;line-height:1.6;margin:0;">${review.comment}</p>
    </div>
  `;
}

// ---- Filter Panel ----
function renderFilterPanel(filters = {}) {
  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Hyderabad'];
  
  return `
    <div class="card" style="position:sticky;top:88px;">
      <div class="card-body">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
          <h4 style="font-size:16px;">Filters</h4>
          <button class="btn btn-ghost btn-sm" onclick="clearFilters()">Clear All</button>
        </div>

        <div class="filter-section">
          <h5 style="font-size:13px;font-weight:600;color:#475569;margin-bottom:10px;">Service Type</h5>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <label class="form-checkbox"><input type="checkbox" name="type" value="maid" ${filters.type?.includes('maid') ? 'checked' : ''} onchange="applyFilters()"> 🧹 Maid</label>
            <label class="form-checkbox"><input type="checkbox" name="type" value="babysitter" ${filters.type?.includes('babysitter') ? 'checked' : ''} onchange="applyFilters()"> 👶 Babysitter</label>
            <label class="form-checkbox"><input type="checkbox" name="type" value="nanny" ${filters.type?.includes('nanny') ? 'checked' : ''} onchange="applyFilters()"> 👩‍👧‍👦 Nanny</label>
          </div>
        </div>

        <div class="divider" style="margin:16px 0;"></div>

        <div class="filter-section">
          <h5 style="font-size:13px;font-weight:600;color:#475569;margin-bottom:10px;">Experience</h5>
          <select class="form-input" id="filter-experience" onchange="applyFilters()" style="padding:8px 12px;font-size:13px;">
            <option value="">Any Experience</option>
            <option value="2" ${filters.minExperience == 2 ? 'selected' : ''}>2+ years</option>
            <option value="5" ${filters.minExperience == 5 ? 'selected' : ''}>5+ years</option>
            <option value="8" ${filters.minExperience == 8 ? 'selected' : ''}>8+ years</option>
            <option value="10" ${filters.minExperience == 10 ? 'selected' : ''}>10+ years</option>
          </select>
        </div>

        <div class="divider" style="margin:16px 0;"></div>

        <div class="filter-section">
          <h5 style="font-size:13px;font-weight:600;color:#475569;margin-bottom:10px;">Minimum Rating</h5>
          <div style="display:flex;gap:4px;">
            ${[4.5, 4.0, 3.5, 3.0].map(r => `
              <button class="pill ${filters.minRating == r ? 'active' : ''}" onclick="setRatingFilter(${r})">${r}+</button>
            `).join('')}
          </div>
        </div>

        <div class="divider" style="margin:16px 0;"></div>

        <div class="filter-section">
          <h5 style="font-size:13px;font-weight:600;color:#475569;margin-bottom:10px;">Verification</h5>
          <label class="form-checkbox"><input type="checkbox" id="filter-verified" ${filters.verified ? 'checked' : ''} onchange="applyFilters()"> Verified Only</label>
        </div>

        <div class="divider" style="margin:16px 0;"></div>

        <div class="filter-section">
          <h5 style="font-size:13px;font-weight:600;color:#475569;margin-bottom:10px;">City</h5>
          <select class="form-input" id="filter-city" onchange="applyFilters()" style="padding:8px 12px;font-size:13px;">
            <option value="">All Cities</option>
            ${cities.map(c => `<option value="${c}" ${filters.city === c ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
        </div>
      </div>
    </div>
  `;
}

// ---- Stats Card ----
function renderStatCard(icon, label, value, trend, trendDir, colorClass) {
  return `
    <div class="stat-card">
      <div class="stat-icon ${colorClass}">${icon}</div>
      <div class="stat-value counter-animate">${value}</div>
      <div class="stat-label">${label}</div>
      ${trend ? `<span class="stat-trend ${trendDir}">${trendDir === 'up' ? '↑' : '↓'} ${trend}</span>` : ''}
    </div>
  `;
}

// ---- Admin Sidebar ----
function renderAdminSidebar() {
  const currentPath = router.getPath();
  const complaints = store.getAll('complaints').filter(c => c.status !== 'resolved');
  const pendingHelpers = store.getAll('helpers').filter(h => !h.verified);

  return `
    <aside class="admin-sidebar" id="admin-sidebar">
      <div class="sidebar-section">
        <div class="sidebar-title">Main</div>
        <a class="sidebar-link ${currentPath === '/admin/dashboard' ? 'active' : ''}" href="#/admin/dashboard">
          <span class="link-icon">📊</span> Dashboard
        </a>
      </div>
      <div class="sidebar-section">
        <div class="sidebar-title">Management</div>
        <a class="sidebar-link ${currentPath === '/admin/helpers' ? 'active' : ''}" href="#/admin/helpers">
          <span class="link-icon">👷</span> Helpers
          ${pendingHelpers.length ? `<span class="link-badge">${pendingHelpers.length}</span>` : ''}
        </a>
        <a class="sidebar-link ${currentPath === '/admin/bookings' ? 'active' : ''}" href="#/admin/bookings">
          <span class="link-icon">📋</span> Bookings
        </a>
        <a class="sidebar-link ${currentPath === '/admin/users' ? 'active' : ''}" href="#/admin/users">
          <span class="link-icon">👥</span> Users
        </a>
        <a class="sidebar-link ${currentPath === '/admin/complaints' ? 'active' : ''}" href="#/admin/complaints">
          <span class="link-icon">📢</span> Complaints
          ${complaints.length ? `<span class="link-badge">${complaints.length}</span>` : ''}
        </a>
      </div>
      <div class="sidebar-section" style="margin-top:auto;padding-top:16px;border-top:1px solid #e2e8f0;">
        <a class="sidebar-link" onclick="resetPlatformData()">
          <span class="link-icon">🔄</span> Reset Demo Data
        </a>
      </div>
    </aside>
  `;
}

// ---- Utility Functions ----
function formatDate(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatDateRange(start, end) {
  if (!start) return '-';
  const s = new Date(start).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  if (!end || start === end) return s;
  const e = new Date(end).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  return `${s} - ${e}`;
}

function timeAgo(dateStr) {
  const now = new Date();
  const d = new Date(dateStr);
  const diff = Math.floor((now - d) / 1000);
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return formatDate(dateStr);
}

// ---- Booking Actions ----
async function cancelBooking(bookingId) {
  const confirmed = await Modal.confirm({
    title: 'Cancel Booking',
    message: 'Are you sure you want to cancel this booking? This action cannot be undone.',
    confirmText: 'Yes, Cancel',
    type: 'danger'
  });
  if (confirmed) {
    store.update('bookings', bookingId, { status: 'cancelled' });
    toast.success('Booking cancelled successfully');
    router.handleRoute();
  }
}

async function acceptBooking(bookingId) {
  store.update('bookings', bookingId, { status: 'active' });
  toast.success('Booking accepted! Service has been scheduled.');
  router.handleRoute();
}

async function rejectBooking(bookingId) {
  const confirmed = await Modal.confirm({
    title: 'Reject Booking',
    message: 'Are you sure you want to reject this service request?',
    confirmText: 'Reject',
    type: 'danger'
  });
  if (confirmed) {
    store.update('bookings', bookingId, { status: 'cancelled' });
    toast.info('Booking request rejected');
    router.handleRoute();
  }
}

function openReviewModal(bookingId) {
  const booking = store.getById('bookings', bookingId);
  if (!booking) return;

  const helper = store.getById('helpers', booking.helperId);

  Modal.show({
    title: 'Leave a Review',
    content: `
      <div style="text-align:center;margin-bottom:20px;">
        <p style="color:#475569;margin-bottom:12px;">How was your experience with <strong>${helper?.name || 'the helper'}</strong>?</p>
        <div id="rating-selector" style="display:flex;gap:8px;justify-content:center;font-size:32px;cursor:pointer;">
          ${[1,2,3,4,5].map(i => `<span class="star empty" data-rating="${i}" onclick="selectRating(${i})" onmouseover="hoverRating(${i})" onmouseout="resetRatingHover()">★</span>`).join('')}
        </div>
        <div id="rating-label" style="font-size:13px;color:#94a3b8;margin-top:8px;">Select a rating</div>
      </div>
      <div class="form-group">
        <label class="form-label">Your Review</label>
        <textarea class="form-input" id="review-comment" placeholder="Tell us about your experience..." rows="4"></textarea>
      </div>
    `,
    footer: `
      <button class="btn btn-ghost" onclick="Modal.close()">Cancel</button>
      <button class="btn btn-primary" onclick="submitReview('${bookingId}')">Submit Review</button>
    `
  });

  window._selectedRating = 0;
}

function selectRating(rating) {
  window._selectedRating = rating;
  const labels = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];
  document.getElementById('rating-label').textContent = labels[rating];
  updateRatingStars(rating);
}

function hoverRating(rating) {
  updateRatingStars(rating);
}

function resetRatingHover() {
  updateRatingStars(window._selectedRating || 0);
}

function updateRatingStars(rating) {
  const stars = document.querySelectorAll('#rating-selector .star');
  stars.forEach((star, i) => {
    star.classList.toggle('empty', i >= rating);
    star.style.color = i < rating ? '#f59e0b' : '#cbd5e1';
  });
}

function submitReview(bookingId) {
  const rating = window._selectedRating;
  const comment = document.getElementById('review-comment')?.value?.trim();

  if (!rating) { toast.error('Please select a rating'); return; }
  if (!comment) { toast.error('Please write a review'); return; }

  const booking = store.getById('bookings', bookingId);

  store.create('reviews', {
    bookingId,
    userId: auth.getUserId(),
    helperId: booking.helperId,
    rating,
    comment
  });

  // Update helper rating
  const helperReviews = store.query('reviews', { helperId: booking.helperId });
  const avgRating = helperReviews.reduce((s, r) => s + r.rating, 0) / helperReviews.length;
  store.update('helpers', booking.helperId, {
    rating: Math.round(avgRating * 10) / 10,
    reviewCount: helperReviews.length
  });

  Modal.close();
  toast.success('Review submitted successfully! Thank you for your feedback.');
  router.handleRoute();
}

function resetPlatformData() {
  Modal.confirm({
    title: 'Reset Demo Data',
    message: 'This will reset all data to the original demo state. Any changes you made will be lost.',
    confirmText: 'Reset',
    type: 'danger'
  }).then(confirmed => {
    if (confirmed) {
      store.reset();
      auth.logout();
      toast.success('Platform data has been reset');
      router.navigate('/');
    }
  });
}
