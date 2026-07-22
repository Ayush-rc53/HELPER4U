/* ============================================
   HELPER4U — Detailed Helper Profile View
   ============================================ */

async function renderHelperProfilePage(params = {}) {
  const container = document.getElementById('page-content');
  if (!container) return;

  container.className = 'page-content';
  
  const helper = store.getById('helpers', params.id);
  if (!helper) {
    container.innerHTML = `
      <div class="container text-center" style="padding: 100px 20px;">
        <h2>Helper Profile Not Found</h2>
        <p style="margin-bottom: 24px;">The helper profile you are looking for does not exist or has been removed.</p>
        <a href="#/browse" class="btn btn-primary">Browse Helpers</a>
      </div>
    `;
    return;
  }

  const reviews = store.query('reviews', { helperId: helper.id });
  const initials = auth.getInitials(helper.name);
  const color = auth.getAvatarColor(helper.name);
  const stars = renderStars(helper.rating || 0, 'stars-lg');

  container.innerHTML = `
    <!-- Profile Hero -->
    <section class="profile-hero">
      <div class="container">
        <div class="profile-hero-inner">
          <div class="avatar avatar-2xl" style="background:${color}; box-shadow: 0 10px 25px rgba(0,0,0,0.2); border: 4px solid rgba(255,255,255,0.2);">${initials}</div>
          <div class="profile-hero-info">
            <h1 style="display:flex; align-items:center; gap:12px; margin-bottom:8px;">
              ${helper.name}
              ${helper.verified ? '<span class="badge badge-verified" style="font-size:12px; padding:4px 10px;">✓ Background Verified</span>' : ''}
            </h1>
            <p style="font-size:16px; color: var(--color-dark-200); max-width:600px; line-height:1.5;">${helper.bio || 'No details added.'}</p>
            <div class="profile-meta">
              <span class="profile-meta-item">📍 ${helper.city || 'Mumbai'}</span>
              <span class="profile-meta-item">⏱️ ${helper.experience || 0} Years Experience</span>
              <span class="profile-meta-item">⭐ ${(helper.rating || 0).toFixed(1)} (${helper.reviewCount || 0} reviews)</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Profile Main Body -->
    <div class="container">
      <div class="profile-body">
        <!-- Left: details & reviews -->
        <div>
          <!-- Core Details -->
          <div class="card" style="margin-bottom: 32px; border-radius: 16px;">
            <div class="card-body" style="padding: 32px;">
              <h4 style="font-size: 18px; margin-bottom: 20px; border-bottom: 2px solid #f1f5f9; padding-bottom: 12px;">Skills & Competencies</h4>
              <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 32px;">
                ${(helper.skills || []).map(s => `<span class="badge badge-outline badge-lg">${s}</span>`).join('')}
              </div>

              <h4 style="font-size: 18px; margin-bottom: 16px; border-bottom: 2px solid #f1f5f9; padding-bottom: 12px;">Weekly Availability</h4>
              <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px;">
                ${Object.entries(helper.availability || {}).map(([day, available]) => `
                  <div style="padding: 12px 16px; border-radius: 12px; border: 1px solid ${available ? 'var(--color-success-light)' : '#e2e8f0'}; background: ${available ? 'var(--color-success-50)' : '#f8fafc'}; text-align: center; min-width: 80px;">
                    <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--color-dark-400);">${day}</div>
                    <div style="font-size: 18px; margin-top: 4px;">${available ? '🟢' : '🔴'}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Reviews Section -->
          <div class="card" style="border-radius: 16px;">
            <div class="card-body" style="padding: 32px;">
              <h4 style="font-size: 18px; margin-bottom: 20px; border-bottom: 2px solid #f1f5f9; padding-bottom: 12px; display: flex; align-items: center; justify-content: space-between;">
                Family Feedback
                <span style="font-size: 14px; font-weight: normal; color: var(--color-dark-400);">${reviews.length} total reviews</span>
              </h4>
              ${reviews.length === 0 ? `
                <div class="empty-state" style="padding: 20px 0;">
                  <p>No feedback left for this helper yet.</p>
                </div>
              ` : `
                <div style="display:flex; flex-direction:column;">
                  ${reviews.map(r => renderReviewCard(r)).join('')}
                </div>
              `}
            </div>
          </div>
        </div>

        <!-- Right: Booking Callout Card -->
        <aside>
          <div class="card shadow-lg" style="position: sticky; top: 100px; border-radius: 16px; border-color: var(--color-primary-100);">
            <div class="card-body" style="padding: 28px;">
              <h4 style="font-size: 20px; margin-bottom: 20px; text-align: center;">Book Assistance</h4>
              
              <div style="background: var(--color-bg-alt); border-radius: 12px; padding: 16px; margin-bottom: 20px;">
                <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-dark-400); margin-bottom: 6px;">Pricing Rates</div>
                <div style="display:flex; flex-direction:column; gap:8px;">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-size: 13px; color: var(--color-dark-500);">Hourly plan</span>
                    <strong style="color: var(--color-dark-700);">₹${helper.pricing?.hourly || 0}/hr</strong>
                  </div>
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-size: 13px; color: var(--color-dark-500);">Monthly plan</span>
                    <strong style="color: var(--color-dark-700);">₹${(helper.pricing?.monthly || 0).toLocaleString()}/mo</strong>
                  </div>
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-size: 13px; color: var(--color-dark-500);">Annual plan</span>
                    <strong style="color: var(--color-dark-700);">₹${(helper.pricing?.yearly || 0).toLocaleString()}/yr</strong>
                  </div>
                </div>
              </div>

              ${auth.isUser() ? `
                <button class="btn btn-primary w-full btn-lg" onclick="router.navigate('/helper/${helper.id}/booking')">🚀 Hire ${helper.name.split(' ')[0]}</button>
              ` : auth.isHelper() ? `
                <div style="text-align: center; color: var(--color-dark-400); font-size: 13px; padding: 8px;">
                  ⚠️ Signed in as helper. Only households can book.
                </div>
              ` : `
                <button class="btn btn-primary w-full btn-lg" onclick="router.navigate('/login')">Sign In to Book</button>
              `}

              <div style="display:flex; align-items:center; gap:8px; justify-content:center; margin-top:16px; font-size:12px; color: var(--color-dark-400);">
                <span>🔒</span> Safe & secure bookings
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `;
}
