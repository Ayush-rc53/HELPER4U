/* ============================================
   HELPER4U — Helper Availability Management
   ============================================ */

async function renderHelperAvailabilityPage() {
  const container = document.getElementById('page-content');
  if (!container) return;

  container.className = 'page-content';
  
  const helper = auth.getUser();
  const availability = helper.availability || { mon: true, tue: true, wed: true, thu: true, fri: true, sat: false, sun: false };

  container.innerHTML = `
    <div class="container" style="padding: 40px var(--space-6);">
      <div style="margin-bottom: 32px;">
        <h1 style="font-size: 28px; font-weight: 800; color: var(--color-dark);">Manage Work Schedule & Plans</h1>
        <p style="color: var(--color-dark-400);">Outline the weekdays you are open to take bookings and configure pricing subscriptions.</p>
      </div>

      <div class="booking-layout">
        <!-- Availability grid -->
        <div class="card">
          <div class="card-body">
            <h4 style="font-size: 16px; margin-bottom: 20px; border-bottom: 1px solid #f1f5f9; padding-bottom: 12px;">Weekly Availability</h4>
            
            <p style="font-size:13px; color: var(--color-dark-400); margin-bottom: 24px;">Toggle your workdays. Households will only be able to book start dates on your active weekdays.</p>

            <div style="display:flex; flex-direction:column; gap:16px;">
              ${Object.entries(availability).map(([day, val]) => `
                <div style="display:flex; align-items:center; justify-content:space-between; padding: 12px 16px; border: 1.5px solid ${val ? 'var(--color-success-light)' : 'var(--color-dark-100)'}; border-radius: 12px; background: ${val ? 'var(--color-success-50)' : 'white'};">
                  <div style="display:flex; align-items:center; gap:12px;">
                    <span style="font-size: 20px;">${val ? '🟢' : '⚪'}</span>
                    <strong style="text-transform: capitalize; color: var(--color-dark-700);">${day}</strong>
                  </div>
                  <label class="form-checkbox" style="margin:0;">
                    <input type="checkbox" class="avail-day-toggle" data-day="${day}" ${val ? 'checked' : ''} onchange="toggleDayStatus('${day}')">
                    <span>Available</span>
                  </label>
                </div>
              `).join('')}
            </div>

            <div style="margin-top: 32px; display:flex; justify-content:flex-end;">
              <button class="btn btn-primary" onclick="saveAvailabilityChanges()">Save Workdays Schedule</button>
            </div>
          </div>
        </div>

        <!-- Plan rates details -->
        <aside>
          <div class="card">
            <div class="card-body">
              <h4 style="font-size: 16px; margin-bottom: 20px; border-bottom: 1px solid #f1f5f9; padding-bottom: 12px;">Manage Plan Rates</h4>
              <form id="helper-rates-form" onsubmit="saveHelperRates(event)">
                <div class="form-group">
                  <label class="form-label">Hourly Rate (₹)</label>
                  <input type="number" class="form-input" id="avail-rate-hourly" value="${helper.pricing?.hourly || 250}" required min="50">
                </div>
                <div class="form-group">
                  <label class="form-label">Monthly Rate (₹)</label>
                  <input type="number" class="form-input" id="avail-rate-monthly" value="${helper.pricing?.monthly || 8000}" required min="1000">
                </div>
                <div class="form-group">
                  <label class="form-label">Yearly Subscription Rate (₹)</label>
                  <input type="number" class="form-input" id="avail-rate-yearly" value="${helper.pricing?.yearly || 84000}" required min="10000">
                </div>
                <button type="submit" class="btn btn-primary w-full" style="margin-top:16px;">Save Pricing Rates</button>
              </form>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `;
}

function toggleDayStatus(day) {
  // Visually update the container border and color in real time
  const checkbox = event.target;
  const parent = checkbox.closest('div');
  if (parent) {
    const isChecked = checkbox.checked;
    parent.style.borderColor = isChecked ? 'var(--color-success-light)' : 'var(--color-dark-100)';
    parent.style.backgroundColor = isChecked ? 'var(--color-success-50)' : 'white';
    parent.querySelector('span').textContent = isChecked ? '🟢' : '⚪';
  }
}

function saveAvailabilityChanges() {
  const checkboxes = document.querySelectorAll('.avail-day-toggle');
  const availability = {};
  
  checkboxes.forEach(cb => {
    availability[cb.dataset.day] = cb.checked;
  });

  auth.updateProfile({ availability });
  toast.success('Your weekly workday schedule has been updated!');
}

function saveHelperRates(event) {
  event.preventDefault();
  const hourly = parseInt(document.getElementById('avail-rate-hourly').value);
  const monthly = parseInt(document.getElementById('avail-rate-monthly').value);
  const yearly = parseInt(document.getElementById('avail-rate-yearly').value);

  auth.updateProfile({
    pricing: { hourly, monthly, yearly }
  });

  toast.success('Your pricing plan rates have been updated successfully!');
}
