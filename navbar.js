/* ============================================
   HELPER4U — Navbar Component
   ============================================ */

function renderNavbar() {
  const user = auth.getUser();
  const role = auth.getRole();
  const currentPath = router.getPath();
  const isLanding = currentPath === '/' && !user;

  let navLinks = '';
  let actions = '';

  if (!user) {
    navLinks = `
      <a href="#/" class="nav-link ${currentPath === '/' ? 'active' : ''}">Home</a>
      <a href="#/browse" class="nav-link ${currentPath === '/browse' ? 'active' : ''}">Browse Helpers</a>
    `;
    actions = `
      <a href="#/login" class="btn btn-ghost btn-sm">Log In</a>
      <a href="#/register" class="btn btn-primary btn-sm">Sign Up</a>
    `;
  } else if (role === 'user') {
    navLinks = `
      <a href="#/dashboard" class="nav-link ${currentPath === '/dashboard' ? 'active' : ''}">Dashboard</a>
      <a href="#/browse" class="nav-link ${currentPath === '/browse' ? 'active' : ''}">Find Helpers</a>
      <a href="#/my-bookings" class="nav-link ${currentPath === '/my-bookings' ? 'active' : ''}">My Bookings</a>
    `;
    actions = renderUserMenu(user);
  } else if (role === 'helper') {
    navLinks = `
      <a href="#/helper/dashboard" class="nav-link ${currentPath === '/helper/dashboard' ? 'active' : ''}">Dashboard</a>
      <a href="#/helper/jobs" class="nav-link ${currentPath === '/helper/jobs' ? 'active' : ''}">My Jobs</a>
      <a href="#/helper/availability" class="nav-link ${currentPath === '/helper/availability' ? 'active' : ''}">Availability</a>
    `;
    actions = renderUserMenu(user);
  } else if (role === 'admin') {
    navLinks = `
      <a href="#/admin/dashboard" class="nav-link ${currentPath === '/admin/dashboard' ? 'active' : ''}">Dashboard</a>
      <a href="#/admin/helpers" class="nav-link ${currentPath.startsWith('/admin/helpers') ? 'active' : ''}">Helpers</a>
      <a href="#/admin/bookings" class="nav-link ${currentPath === '/admin/bookings' ? 'active' : ''}">Bookings</a>
      <a href="#/admin/users" class="nav-link ${currentPath === '/admin/users' ? 'active' : ''}">Users</a>
      <a href="#/admin/complaints" class="nav-link ${currentPath === '/admin/complaints' ? 'active' : ''}">Complaints</a>
    `;
    actions = renderUserMenu(user);
  }

  return `
    <nav class="navbar ${isLanding ? 'dark' : ''}" id="main-navbar">
      <div class="navbar-inner">
        <a href="#/" class="navbar-brand">
          <div class="brand-icon">🏠</div>
          <span>Helper<span class="text-gradient">4U</span></span>
        </a>
        
        <div class="navbar-nav" id="nav-links">
          ${navLinks}
        </div>

        <div class="navbar-actions">
          ${actions}
          <button class="mobile-menu-btn" onclick="toggleMobileMenu()" aria-label="Toggle menu">☰</button>
        </div>
      </div>
    </nav>
  `;
}

function renderUserMenu(user) {
  const initials = auth.getInitials(user.name);
  const color = auth.getAvatarColor(user.name);

  return `
    <div class="dropdown" id="user-dropdown">
      <div class="navbar-user" onclick="toggleDropdown('user-dropdown')">
        <div class="navbar-user-info hide-mobile">
          <div class="navbar-user-name">${user.name}</div>
          <div class="navbar-user-role">${user.role === 'helper' ? (user.type || 'Helper') : user.role}</div>
        </div>
        <div class="avatar avatar-sm" style="background:${color};">${initials}</div>
      </div>
      <div class="dropdown-menu">
        <div style="padding:12px 16px;border-bottom:1px solid #e2e8f0;">
          <div style="font-weight:600;color:#0f172a;font-size:14px;">${user.name}</div>
          <div style="font-size:12px;color:#64748b;">${user.email}</div>
        </div>
        <a class="dropdown-item" href="#/${user.role === 'admin' ? 'admin/dashboard' : user.role === 'helper' ? 'helper/dashboard' : 'dashboard'}">
          <span>📊</span> Dashboard
        </a>
        <div class="dropdown-divider"></div>
        <a class="dropdown-item danger" onclick="auth.logout()">
          <span>🚪</span> Sign Out
        </a>
      </div>
    </div>
  `;
}

function toggleMobileMenu() {
  document.getElementById('nav-links')?.classList.toggle('open');
}

function toggleDropdown(id) {
  const dropdown = document.getElementById(id);
  if (!dropdown) return;
  
  // Close all other dropdowns
  document.querySelectorAll('.dropdown.open').forEach(d => {
    if (d.id !== id) d.classList.remove('open');
  });
  
  dropdown.classList.toggle('open');
}

// Close dropdowns on outside click
document.addEventListener('click', (e) => {
  if (!e.target.closest('.dropdown')) {
    document.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
  }
});
