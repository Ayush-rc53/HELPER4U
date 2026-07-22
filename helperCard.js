/* ============================================
   HELPER4U — Helper Card Component
   ============================================ */

function renderHelperCard(helper) {
  const initials = auth.getInitials(helper.name);
  const color = auth.getAvatarColor(helper.name);
  const stars = renderStars(helper.rating || 0);
  const typeColors = {
    maid: 'badge-primary',
    babysitter: 'badge-secondary',
    nanny: 'badge-success'
  };
  const typeIcons = {
    maid: '🧹',
    babysitter: '👶',
    nanny: '👩‍👧‍👦'
  };

  return `
    <div class="card hover-lift" style="cursor:pointer;" onclick="router.navigate('/helper/${helper.id}')">
      <div class="card-body" style="padding:24px;">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:16px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="avatar avatar-lg" style="background:${color};">${initials}</div>
            <div>
              <h5 style="font-size:16px;margin-bottom:2px;display:flex;align-items:center;gap:6px;">
                ${helper.name}
                ${helper.verified ? '<span class="badge badge-verified" style="font-size:10px;padding:2px 6px;">✓ Verified</span>' : ''}
              </h5>
              <span class="badge ${typeColors[helper.type] || 'badge-outline'}" style="font-size:11px;">
                ${typeIcons[helper.type] || ''} ${helper.type ? helper.type.charAt(0).toUpperCase() + helper.type.slice(1) : 'Helper'}
              </span>
            </div>
          </div>
        </div>
        
        <p style="font-size:13px;color:#64748b;margin-bottom:16px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.5;">
          ${helper.bio || 'No description available.'}
        </p>

        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px;">
          ${(helper.skills || []).slice(0, 3).map(s => 
            `<span class="badge badge-outline" style="font-size:11px;">${s}</span>`
          ).join('')}
          ${(helper.skills || []).length > 3 ? `<span class="badge badge-outline" style="font-size:11px;">+${helper.skills.length - 3}</span>` : ''}
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;padding-top:16px;border-top:1px solid #e2e8f0;">
          <div>
            <div style="display:flex;align-items:center;gap:4px;margin-bottom:2px;">
              ${stars}
              <span style="font-size:13px;font-weight:700;color:#0f172a;margin-left:4px;">${(helper.rating || 0).toFixed(1)}</span>
            </div>
            <span style="font-size:11px;color:#94a3b8;">${helper.reviewCount || 0} reviews</span>
          </div>
          <div style="text-align:right;">
            <div style="font-family:'Outfit',sans-serif;font-size:20px;font-weight:700;color:#0f172a;">
              ₹${helper.pricing?.hourly || 0}<span style="font-size:12px;font-weight:400;color:#94a3b8;">/hr</span>
            </div>
            <span style="font-size:11px;color:#94a3b8;">${helper.experience || 0} yrs exp</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderStars(rating, size = '') {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  let html = `<div class="stars ${size}">`;
  for (let i = 0; i < fullStars; i++) html += '<span class="star">★</span>';
  if (hasHalf) html += '<span class="star" style="opacity:0.5;">★</span>';
  for (let i = 0; i < emptyStars; i++) html += '<span class="star empty">★</span>';
  html += '</div>';
  return html;
}

function renderHelperCardSkeleton() {
  return `
    <div class="card" style="pointer-events:none;">
      <div class="card-body" style="padding:24px;">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
          <div class="skeleton skeleton-avatar" style="width:64px;height:64px;"></div>
          <div style="flex:1;">
            <div class="skeleton skeleton-title" style="width:70%;"></div>
            <div class="skeleton skeleton-text" style="width:40%;"></div>
          </div>
        </div>
        <div class="skeleton skeleton-text"></div>
        <div class="skeleton skeleton-text" style="width:80%;"></div>
        <div style="display:flex;gap:6px;margin:16px 0;">
          <div class="skeleton" style="width:60px;height:22px;border-radius:12px;"></div>
          <div class="skeleton" style="width:50px;height:22px;border-radius:12px;"></div>
          <div class="skeleton" style="width:70px;height:22px;border-radius:12px;"></div>
        </div>
        <div style="border-top:1px solid #e2e8f0;padding-top:16px;display:flex;justify-content:space-between;">
          <div class="skeleton" style="width:80px;height:20px;"></div>
          <div class="skeleton" style="width:60px;height:24px;"></div>
        </div>
      </div>
    </div>
  `;
}
