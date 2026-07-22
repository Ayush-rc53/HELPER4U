/* ============================================
   HELPER4U — Authentication & Session Management
   ============================================ */

class Auth {
  constructor() {
    this.currentUser = null;
    this.loadSession();
  }

  loadSession() {
    const session = localStorage.getItem('h4u_session');
    if (session) {
      const { userId, role } = JSON.parse(session);
      if (role === 'helper') {
        this.currentUser = store.getAll('helpers').find(h => h.id === userId);
      } else {
        this.currentUser = store.getAll('users').find(u => u.id === userId);
      }
      if (!this.currentUser) {
        this.logout();
      }
    }
  }

  login(email, password, role) {
    let user = null;

    if (role === 'helper') {
      const helpers = store.getAll('helpers');
      user = helpers.find(h => h.email === email && h.password === password);
    } else {
      const users = store.getAll('users');
      user = users.find(u => u.email === email && u.password === password && u.role === role);
    }

    if (!user) {
      return { success: false, message: 'Invalid email or password' };
    }

    this.currentUser = user;
    localStorage.setItem('h4u_session', JSON.stringify({
      userId: user.id,
      role: user.role
    }));

    return { success: true, user };
  }

  register(data) {
    // Check if email already exists
    const allUsers = store.getAll('users');
    const allHelpers = store.getAll('helpers');

    if (allUsers.some(u => u.email === data.email) || allHelpers.some(h => h.email === data.email)) {
      return { success: false, message: 'Email already registered' };
    }

    let newUser;

    if (data.role === 'helper') {
      newUser = store.create('helpers', {
        name: data.name,
        email: data.email,
        password: data.password,
        phone: data.phone,
        role: 'helper',
        type: data.serviceType || 'maid',
        experience: parseInt(data.experience) || 0,
        skills: data.skills || [],
        bio: data.bio || '',
        avatar: '',
        verified: false,
        documents: [],
        availability: { mon: true, tue: true, wed: true, thu: true, fri: true, sat: false, sun: false },
        preferredPlans: data.preferredPlans || ['hourly', 'monthly'],
        pricing: {
          hourly: parseInt(data.hourlyRate) || 200,
          monthly: parseInt(data.monthlyRate) || 6000,
          yearly: parseInt(data.yearlyRate) || 65000
        },
        rating: 0,
        reviewCount: 0,
        city: data.city || ''
      });
    } else {
      newUser = store.create('users', {
        name: data.name,
        email: data.email,
        password: data.password,
        phone: data.phone,
        role: 'user',
        avatar: '',
        address: data.address || '',
        city: data.city || ''
      });
    }

    // Auto-login after registration
    this.currentUser = newUser;
    localStorage.setItem('h4u_session', JSON.stringify({
      userId: newUser.id,
      role: newUser.role
    }));

    return { success: true, user: newUser };
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('h4u_session');
    router.navigate('/');
  }

  isLoggedIn() {
    return this.currentUser !== null;
  }

  isAdmin() {
    return this.currentUser?.role === 'admin';
  }

  isHelper() {
    return this.currentUser?.role === 'helper';
  }

  isUser() {
    return this.currentUser?.role === 'user';
  }

  getUser() {
    return this.currentUser;
  }

  getUserId() {
    return this.currentUser?.id;
  }

  getRole() {
    return this.currentUser?.role;
  }

  updateProfile(data) {
    const entity = this.isHelper() ? 'helpers' : 'users';
    const updated = store.update(entity, this.currentUser.id, data);
    if (updated) {
      this.currentUser = updated;
    }
    return updated;
  }

  getInitials(name) {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }

  getAvatarColor(name) {
    if (!name) return '#f97316';
    const colors = [
      '#f97316', '#3b82f6', '#10b981', '#8b5cf6',
      '#ef4444', '#ec4899', '#14b8a6', '#f59e0b'
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  }
}

// Global auth instance
const auth = new Auth();
