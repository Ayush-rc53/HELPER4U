/* ============================================
   HELPER4U — App Initialization
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Hide splash screen after a short delay
  setTimeout(() => {
    const splash = document.getElementById('splash-screen');
    if (splash) {
      splash.classList.add('fade-out');
      setTimeout(() => splash.remove(), 500); // Wait for transition
    }
  }, 1200);

  initApp();
});

function initApp() {
  // ---- Configure Routing Table ----
  router.addRoute('/', renderLandingPage);
  router.addRoute('/login', renderLoginPage);
  router.addRoute('/register', renderRegisterPage);
  
  // Household User pages
  router.addRoute('/dashboard', renderUserDashboard, { requiresAuth: true, role: 'user' });
  router.addRoute('/browse', renderBrowseHelpersPage);
  router.addRoute('/helper/:id', renderHelperProfilePage);
  router.addRoute('/helper/:id/booking', renderBookingPage, { requiresAuth: true, role: 'user' });
  router.addRoute('/my-bookings', renderMyBookingsPage, { requiresAuth: true, role: 'user' });

  // Helper pages
  router.addRoute('/helper/dashboard', renderHelperDashboard, { requiresAuth: true, role: 'helper' });
  router.addRoute('/helper/jobs', renderHelperJobsPage, { requiresAuth: true, role: 'helper' });
  router.addRoute('/helper/availability', renderHelperAvailabilityPage, { requiresAuth: true, role: 'helper' });

  // Admin pages
  router.addRoute('/admin/dashboard', renderAdminDashboard, { requiresAuth: true, role: 'admin' });
  router.addRoute('/admin/helpers', renderAdminHelpersPage, { requiresAuth: true, role: 'admin' });
  router.addRoute('/admin/bookings', renderAdminBookingsPage, { requiresAuth: true, role: 'admin' });
  router.addRoute('/admin/users', renderAdminUsersPage, { requiresAuth: true, role: 'admin' });
  router.addRoute('/admin/complaints', renderAdminComplaintsPage, { requiresAuth: true, role: 'admin' });

  // Fallback 404 route
  router.setFallback(renderNotFoundPage);

  // ---- Route Guard Guarding ----
  router.beforeEach((path, route) => {
    const isLoggedIn = auth.isLoggedIn();
    const userRole = auth.getRole();

    // If page requires auth
    if (route.requiresAuth) {
      if (!isLoggedIn) {
        toast.warning('Please login to access this page.');
        router.navigate('/login');
        return false;
      }
      
      // Role checking
      if (route.role && route.role !== userRole) {
        toast.error('Unauthorized access. Redirecting...');
        if (userRole === 'admin') router.navigate('/admin/dashboard');
        else if (userRole === 'helper') router.navigate('/helper/dashboard');
        else router.navigate('/dashboard');
        return false;
      }
    }

    // Redirect logged in users away from auth pages
    if (isLoggedIn && (path === '/login' || path === '/register')) {
      if (userRole === 'admin') router.navigate('/admin/dashboard');
      else if (userRole === 'helper') router.navigate('/helper/dashboard');
      else router.navigate('/dashboard');
      return false;
    }

    return true;
  });

  // ---- Post-Route Layout Setup ----
  router.afterEach((path, route) => {
    // Re-render navbar
    const navContainer = document.getElementById('navbar-container');
    if (navContainer) {
      navContainer.innerHTML = renderNavbar();
    }
  });

  // Start routing
  router.handleRoute();
}
