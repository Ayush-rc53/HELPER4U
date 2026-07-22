/* ============================================
   HELPER4U — Booking Confirmation page
   ============================================ */

let selectedBookingPlan = 'monthly';

async function renderBookingPage(params = {}) {
  const container = document.getElementById('page-content');
  if (!container) return;

  container.className = 'page-content';
  
  const helper = store.getById('helpers', params.id);
  if (!helper) {
    router.navigate('/browse');
    return;
  }

  selectedBookingPlan = helper.preferredPlans?.[0] || 'monthly';
  
  renderBookingFormHtml(helper);
}

function renderBookingFormHtml(helper) {
  const container = document.getElementById('page-content');
  if (!container) return;

  const initials = auth.getInitials(helper.name);
  const color = auth.getAvatarColor(helper.name);

  // Compute date strings for calendar defaults
  const today = new Date().toISOString().split('T')[0];

  container.innerHTML = `
    <div class="container" style="padding: 40px var(--space-6);">
      <div style="margin-bottom: 32px;">
        <a href="#/helper/${helper.id}" style="font-size: 13px; font-weight: 600; color: var(--color-dark-400); display: inline-flex; align-items: center; gap: 4px; margin-bottom: 8px;">← Back to Profile</a>
        <h1 style="font-size: 28px; font-weight: 800; color: var(--color-dark);">Confirm Subscription Plan</h1>
      </div>

      <div class="booking-layout">
        <!-- Form Area -->
        <div>
          <!-- Plan selector options -->
          <div class="card" style="margin-bottom: 24px;">
            <div class="card-body">
              <h4 style="font-size: 16px; margin-bottom: 16px;">Select Subscription Plan</h4>
              <div class="plan-options">
                ${helper.pricing?.hourly ? `
                  <div class="plan-option ${selectedBookingPlan === 'hourly' ? 'selected' : ''}" onclick="selectPlan('hourly', '${helper.id}')">
                    <div style="font-size: 24px; margin-bottom: 8px;">🕒</div>
                    <h5 style="margin-bottom: 4px;">Hourly</h5>
                    <strong style="color: var(--color-primary);">₹${helper.pricing.hourly}/hr</strong>
                  </div>
                ` : ''}
                ${helper.pricing?.monthly ? `
                  <div class="plan-option ${selectedBookingPlan === 'monthly' ? 'selected' : ''}" onclick="selectPlan('monthly', '${helper.id}')">
                    <div style="font-size: 24px; margin-bottom: 8px;">📅</div>
                    <h5 style="margin-bottom: 4px;">Monthly</h5>
                    <strong style="color: var(--color-primary);">₹${helper.pricing.monthly}/mo</strong>
                  </div>
                ` : ''}
                ${helper.pricing?.yearly ? `
                  <div class="plan-option ${selectedBookingPlan === 'yearly' ? 'selected' : ''}" onclick="selectPlan('yearly', '${helper.id}')">
                    <div style="font-size: 24px; margin-bottom: 8px;">🏆</div>
                    <h5 style="margin-bottom: 4px;">Yearly</h5>
                    <strong style="color: var(--color-primary);">₹${helper.pricing.yearly}/yr</strong>
                  </div>
                ` : ''}
              </div>
            </div>
          </div>

          <!-- Schedule details form -->
          <div class="card">
            <div class="card-body">
              <h4 style="font-size: 16px; margin-bottom: 16px;">Schedule Details</h4>
              <form id="booking-details-form" onsubmit="handleBookingSubmit(event, '${helper.id}')">
                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label">Start Date</label>
                    <input type="date" class="form-input" id="book-start-date" min="${today}" value="${today}" required onchange="calculateAmounts('${helper.id}')">
                  </div>
                  <div class="form-group">
                    <label class="form-label" id="duration-label">${selectedBookingPlan === 'hourly' ? 'Hours Needed' : selectedBookingPlan === 'monthly' ? 'Months' : 'Years'}</label>
                    <input type="number" class="form-input" id="book-duration" min="1" value="1" required onchange="calculateAmounts('${helper.id}')" oninput="calculateAmounts('${helper.id}')">
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label">Special Requirements / Instructions</label>
                  <textarea class="form-input" id="book-requirements" rows="4" placeholder="Any specific tasks, allergies, infant care details, daily chores to outline..."></textarea>
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:32px;">
                  <a href="#/helper/${helper.id}" class="btn btn-ghost">Cancel</a>
                  <button type="submit" class="btn btn-primary btn-lg">Request Booking</button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <!-- Sidebar Summary -->
        <aside>
          <div class="card booking-summary" style="border-radius: 16px; box-shadow: var(--shadow-lg);">
            <div class="card-body" style="padding: 24px;">
              <h4 style="font-size: 16px; margin-bottom: 16px; border-bottom: 1px solid #f1f5f9; padding-bottom: 12px;">Booking Summary</h4>
              
              <div style="display:flex; align-items:center; gap:12px; margin-bottom:20px;">
                <div class="avatar" style="background:${color};">${initials}</div>
                <div>
                  <h5 style="font-size:14px; margin:0;">${helper.name}</h5>
                  <span style="font-size:12px; color: var(--color-dark-400);">${helper.type.toUpperCase()}</span>
                </div>
              </div>

              <div style="display:flex; flex-direction:column; gap:12px; font-size:13px; color: var(--color-dark-500); margin-bottom:20px;">
                <div style="display:flex; justify-content:space-between;">
                  <span>Plan Rate</span>
                  <strong style="color: var(--color-dark-700);" id="summary-plan-rate">Calculating...</strong>
                </div>
                <div style="display:flex; justify-content:space-between;">
                  <span>Duration</span>
                  <strong style="color: var(--color-dark-700);" id="summary-duration">Calculating...</strong>
                </div>
                <div style="display:flex; justify-content:space-between;">
                  <span>Convenience Fee</span>
                  <strong style="color: var(--color-dark-700);">₹250</strong>
                </div>
              </div>

              <div style="border-top:1px dashed #cbd5e1; padding-top:16px; display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
                <span style="font-size:14px; font-weight:600; color: var(--color-dark);">Total Amount</span>
                <strong style="font-size:20px; font-weight:800; color: var(--color-dark);" id="summary-total-amount">Calculating...</strong>
              </div>

              <div style="font-size:11px; color: var(--color-dark-400); text-align:center; padding: 8px 0; background: var(--color-bg-alt); border-radius: 8px;">
                💳 Payments will be processed post-service approvals.
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `;

  calculateAmounts(helper.id);
}

function selectPlan(plan, helperId) {
  selectedBookingPlan = plan;
  
  // Update labels and values
  const label = document.getElementById('duration-label');
  if (label) {
    label.textContent = plan === 'hourly' ? 'Hours Needed' : plan === 'monthly' ? 'Months' : 'Years';
  }

  // Active state indicator render
  document.querySelectorAll('.plan-option').forEach(el => el.classList.remove('selected'));
  const target = event.currentTarget;
  if (target) target.classList.add('selected');

  calculateAmounts(helperId);
}

function calculateAmounts(helperId) {
  const helper = store.getById('helpers', helperId);
  if (!helper) return;

  const durationInput = document.getElementById('book-duration');
  let duration = parseInt(durationInput?.value) || 1;

  if (duration < 1) {
    duration = 1;
    if (durationInput) durationInput.value = 1;
  }

  let rate = 0;
  let labelText = '';

  if (selectedBookingPlan === 'hourly') {
    rate = helper.pricing?.hourly || 0;
    labelText = `₹${rate}/hr`;
  } else if (selectedBookingPlan === 'monthly') {
    rate = helper.pricing?.monthly || 0;
    labelText = `₹${rate.toLocaleString()}/mo`;
  } else if (selectedBookingPlan === 'yearly') {
    rate = helper.pricing?.yearly || 0;
    labelText = `₹${rate.toLocaleString()}/yr`;
  }

  const subtotal = rate * duration;
  const convenienceFee = 250;
  const total = subtotal + convenienceFee;

  // Update summary DOM details
  const planRateEl = document.getElementById('summary-plan-rate');
  const durationEl = document.getElementById('summary-duration');
  const totalAmountEl = document.getElementById('summary-total-amount');

  if (planRateEl) planRateEl.textContent = labelText;
  if (durationEl) durationEl.textContent = `${duration} ${selectedBookingPlan === 'hourly' ? 'hour' : selectedBookingPlan === 'monthly' ? 'month' : 'year'}${duration === 1 ? '' : 's'}`;
  if (totalAmountEl) totalAmountEl.textContent = `₹${total.toLocaleString()}`;
}

function handleBookingSubmit(event, helperId) {
  event.preventDefault();
  const helper = store.getById('helpers', helperId);
  if (!helper) return;

  const startDate = document.getElementById('book-start-date').value;
  const duration = parseInt(document.getElementById('book-duration').value);
  const requirements = document.getElementById('book-requirements').value.trim();

  // Compute end date based on plan
  let endDate = new Date(startDate);
  if (selectedBookingPlan === 'hourly') {
    // Ends same day
  } else if (selectedBookingPlan === 'monthly') {
    endDate.setMonth(endDate.getMonth() + duration);
  } else if (selectedBookingPlan === 'yearly') {
    endDate.setFullYear(endDate.getFullYear() + duration);
  }

  // Calculate pricing amount
  let rate = 0;
  if (selectedBookingPlan === 'hourly') rate = helper.pricing?.hourly || 0;
  else if (selectedBookingPlan === 'monthly') rate = helper.pricing?.monthly || 0;
  else if (selectedBookingPlan === 'yearly') rate = helper.pricing?.yearly || 0;

  const totalAmount = (rate * duration) + 250;

  const newBooking = store.create('bookings', {
    userId: auth.getUserId(),
    helperId: helper.id,
    serviceType: helper.type,
    plan: selectedBookingPlan,
    startDate,
    endDate: endDate.toISOString().split('T')[0],
    status: 'pending',
    totalAmount,
    specialRequirements: requirements
  });

  if (newBooking) {
    toast.success('Your booking request has been sent to the helper!');
    router.navigate('/my-bookings');
  } else {
    toast.error('Booking failed. Please try again.');
  }
}
