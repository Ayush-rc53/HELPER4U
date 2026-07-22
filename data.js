/* ============================================
   HELPER4U — Data Store & Seed Data
   ============================================ */

class DataStore {
  constructor() {
    this.listeners = {};
    this.init();
  }

  init() {
    if (!localStorage.getItem('h4u_initialized')) {
      this.seedData();
      localStorage.setItem('h4u_initialized', 'true');
    }
  }

  // ---- CRUD Operations ----
  getAll(entity) {
    const data = localStorage.getItem(`h4u_${entity}`);
    return data ? JSON.parse(data) : [];
  }

  getById(entity, id) {
    const items = this.getAll(entity);
    return items.find(item => item.id === id) || null;
  }

  create(entity, data) {
    const items = this.getAll(entity);
    const newItem = {
      id: this.generateId(),
      ...data,
      createdAt: new Date().toISOString()
    };
    items.push(newItem);
    this.save(entity, items);
    this.emit(`${entity}:created`, newItem);
    return newItem;
  }

  update(entity, id, data) {
    const items = this.getAll(entity);
    const index = items.findIndex(item => item.id === id);
    if (index === -1) return null;
    items[index] = { ...items[index], ...data, updatedAt: new Date().toISOString() };
    this.save(entity, items);
    this.emit(`${entity}:updated`, items[index]);
    return items[index];
  }

  delete(entity, id) {
    const items = this.getAll(entity);
    const filtered = items.filter(item => item.id !== id);
    this.save(entity, filtered);
    this.emit(`${entity}:deleted`, { id });
    return true;
  }

  query(entity, filters = {}) {
    let items = this.getAll(entity);
    
    for (const [key, value] of Object.entries(filters)) {
      if (value === undefined || value === null || value === '') continue;
      if (key === 'search') {
        const search = value.toLowerCase();
        items = items.filter(item =>
          (item.name && item.name.toLowerCase().includes(search)) ||
          (item.bio && item.bio.toLowerCase().includes(search)) ||
          (item.skills && item.skills.some(s => s.toLowerCase().includes(search)))
        );
      } else if (key === 'minRating') {
        items = items.filter(item => (item.rating || 0) >= value);
      } else if (key === 'maxPrice') {
        items = items.filter(item => (item.pricing?.hourly || 0) <= value);
      } else if (key === 'minExperience') {
        items = items.filter(item => (item.experience || 0) >= value);
      } else if (Array.isArray(value)) {
        items = items.filter(item => value.includes(item[key]));
      } else {
        items = items.filter(item => item[key] === value);
      }
    }

    return items;
  }

  // ---- Helpers ----
  save(entity, data) {
    localStorage.setItem(`h4u_${entity}`, JSON.stringify(data));
  }

  generateId() {
    return 'id_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 9);
  }

  // ---- Event System ----
  on(event, callback) {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event].push(callback);
  }

  off(event, callback) {
    if (!this.listeners[event]) return;
    this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
  }

  emit(event, data) {
    if (!this.listeners[event]) return;
    this.listeners[event].forEach(cb => cb(data));
  }

  // ---- Stats ----
  getStats() {
    const users = this.getAll('users').filter(u => u.role === 'user');
    const helpers = this.getAll('helpers');
    const bookings = this.getAll('bookings');
    const reviews = this.getAll('reviews');

    const activeBookings = bookings.filter(b => b.status === 'active');
    const completedBookings = bookings.filter(b => b.status === 'completed');
    const verifiedHelpers = helpers.filter(h => h.verified === true);

    const totalRevenue = completedBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
    const avgRating = reviews.length
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : '0.0';

    return {
      totalUsers: users.length,
      totalHelpers: helpers.length,
      verifiedHelpers: verifiedHelpers.length,
      totalBookings: bookings.length,
      activeBookings: activeBookings.length,
      completedBookings: completedBookings.length,
      pendingBookings: bookings.filter(b => b.status === 'pending').length,
      cancelledBookings: bookings.filter(b => b.status === 'cancelled').length,
      totalRevenue,
      avgRating,
      totalReviews: reviews.length,
      completionRate: bookings.length ? Math.round((completedBookings.length / bookings.length) * 100) : 0
    };
  }

  // ---- Reset ----
  reset() {
    const keys = Object.keys(localStorage).filter(k => k.startsWith('h4u_'));
    keys.forEach(k => localStorage.removeItem(k));
    this.seedData();
    localStorage.setItem('h4u_initialized', 'true');
  }

  // ---- Seed Data ----
  seedData() {
    // Admin user
    const adminUser = {
      id: 'admin_001',
      name: 'Admin Panel',
      email: 'admin@helper4u.com',
      password: 'admin123',
      phone: '+91 9800000000',
      role: 'admin',
      avatar: '',
      city: 'Mumbai',
      createdAt: '2025-01-15T10:00:00Z'
    };

    // Household users
    const users = [
      {
        id: 'user_001',
        name: 'Priya Sharma',
        email: 'priya@example.com',
        password: 'user123',
        phone: '+91 9876543210',
        role: 'user',
        avatar: '',
        address: '42 Marine Drive, Apartment 12B',
        city: 'Mumbai',
        createdAt: '2025-02-01T08:00:00Z'
      },
      {
        id: 'user_002',
        name: 'Rahul Gupta',
        email: 'rahul@example.com',
        password: 'user123',
        phone: '+91 9876543211',
        role: 'user',
        avatar: '',
        address: '15 MG Road, Block C',
        city: 'Delhi',
        createdAt: '2025-02-15T09:30:00Z'
      },
      {
        id: 'user_003',
        name: 'Anita Desai',
        email: 'anita@example.com',
        password: 'user123',
        phone: '+91 9876543212',
        role: 'user',
        avatar: '',
        address: '8 Church Street',
        city: 'Bangalore',
        createdAt: '2025-03-01T11:00:00Z'
      },
      {
        id: 'user_004',
        name: 'Vikram Singh',
        email: 'vikram@example.com',
        password: 'user123',
        phone: '+91 9876543213',
        role: 'user',
        avatar: '',
        address: '23 Park Avenue',
        city: 'Pune',
        createdAt: '2025-03-10T14:00:00Z'
      },
      {
        id: 'user_005',
        name: 'Meera Patel',
        email: 'meera@example.com',
        password: 'user123',
        phone: '+91 9876543214',
        role: 'user',
        avatar: '',
        address: '56 Lake Road',
        city: 'Hyderabad',
        createdAt: '2025-03-20T16:00:00Z'
      }
    ];

    // Helpers
    const helpers = [
      {
        id: 'helper_001',
        name: 'Sunita Devi',
        email: 'sunita@example.com',
        password: 'helper123',
        phone: '+91 9800001001',
        role: 'helper',
        type: 'maid',
        experience: 8,
        skills: ['Cleaning', 'Cooking', 'Laundry', 'Utensil Washing'],
        bio: 'Experienced maid with 8 years of service in premium households. Specialized in deep cleaning and Indian cooking. Known for punctuality and attention to detail.',
        avatar: '',
        verified: true,
        documents: ['Aadhaar Card', 'Police Verification'],
        availability: { mon: true, tue: true, wed: true, thu: true, fri: true, sat: true, sun: false },
        preferredPlans: ['hourly', 'monthly'],
        pricing: { hourly: 250, monthly: 8000, yearly: 84000 },
        rating: 4.8,
        reviewCount: 47,
        city: 'Mumbai',
        createdAt: '2025-01-20T09:00:00Z'
      },
      {
        id: 'helper_002',
        name: 'Kamla Yadav',
        email: 'kamla@example.com',
        password: 'helper123',
        phone: '+91 9800001002',
        role: 'helper',
        type: 'maid',
        experience: 5,
        skills: ['Cleaning', 'Mopping', 'Dusting', 'Organizing'],
        bio: 'Dedicated cleaning professional with 5 years experience. Expert in home organization and maintaining spotless living spaces.',
        avatar: '',
        verified: true,
        documents: ['Aadhaar Card', 'Police Verification'],
        availability: { mon: true, tue: true, wed: true, thu: true, fri: true, sat: false, sun: false },
        preferredPlans: ['monthly', 'yearly'],
        pricing: { hourly: 200, monthly: 6500, yearly: 70000 },
        rating: 4.5,
        reviewCount: 32,
        city: 'Mumbai',
        createdAt: '2025-01-25T10:30:00Z'
      },
      {
        id: 'helper_003',
        name: 'Rekha Sharma',
        email: 'rekha@example.com',
        password: 'helper123',
        phone: '+91 9800001003',
        role: 'helper',
        type: 'nanny',
        experience: 10,
        skills: ['Child Care', 'Early Education', 'Meal Preparation', 'First Aid'],
        bio: 'Certified nanny with 10 years of childcare experience. Trained in early childhood development, first aid, and nutrition. Excellent with children of all ages.',
        avatar: '',
        verified: true,
        documents: ['Aadhaar Card', 'Police Verification', 'Childcare Certificate'],
        availability: { mon: true, tue: true, wed: true, thu: true, fri: true, sat: true, sun: true },
        preferredPlans: ['monthly', 'yearly'],
        pricing: { hourly: 400, monthly: 15000, yearly: 160000 },
        rating: 4.9,
        reviewCount: 63,
        city: 'Delhi',
        createdAt: '2025-01-28T08:00:00Z'
      },
      {
        id: 'helper_004',
        name: 'Pooja Kumari',
        email: 'pooja@example.com',
        password: 'helper123',
        phone: '+91 9800001004',
        role: 'helper',
        type: 'babysitter',
        experience: 3,
        skills: ['Baby Care', 'Diaper Changing', 'Feeding', 'Play Activities'],
        bio: 'Caring babysitter experienced with infants and toddlers. Patient, gentle, and great at keeping children engaged with fun activities.',
        avatar: '',
        verified: true,
        documents: ['Aadhaar Card', 'Police Verification'],
        availability: { mon: true, tue: false, wed: true, thu: false, fri: true, sat: true, sun: true },
        preferredPlans: ['hourly'],
        pricing: { hourly: 300, monthly: 10000, yearly: 108000 },
        rating: 4.6,
        reviewCount: 21,
        city: 'Bangalore',
        createdAt: '2025-02-05T11:00:00Z'
      },
      {
        id: 'helper_005',
        name: 'Lakshmi Bai',
        email: 'lakshmi@example.com',
        password: 'helper123',
        phone: '+91 9800001005',
        role: 'helper',
        type: 'maid',
        experience: 12,
        skills: ['Deep Cleaning', 'Cooking', 'Laundry', 'Ironing', 'Grocery Shopping'],
        bio: 'Senior domestic helper with 12 years of experience across 20+ households. Expert in managing complete household operations including cooking multi-cuisine meals.',
        avatar: '',
        verified: true,
        documents: ['Aadhaar Card', 'Police Verification', 'Experience Letters'],
        availability: { mon: true, tue: true, wed: true, thu: true, fri: true, sat: true, sun: false },
        preferredPlans: ['monthly', 'yearly'],
        pricing: { hourly: 350, monthly: 12000, yearly: 130000 },
        rating: 4.9,
        reviewCount: 78,
        city: 'Pune',
        createdAt: '2025-02-10T09:00:00Z'
      },
      {
        id: 'helper_006',
        name: 'Anjali Mishra',
        email: 'anjali@example.com',
        password: 'helper123',
        phone: '+91 9800001006',
        role: 'helper',
        type: 'nanny',
        experience: 7,
        skills: ['Child Care', 'Homework Help', 'Story Telling', 'Creative Activities'],
        bio: 'Passionate nanny with a background in education. Specializes in after-school care, homework assistance, and nurturing creative development in children aged 3-12.',
        avatar: '',
        verified: true,
        documents: ['Aadhaar Card', 'Police Verification', 'Education Degree'],
        availability: { mon: true, tue: true, wed: true, thu: true, fri: true, sat: false, sun: false },
        preferredPlans: ['monthly'],
        pricing: { hourly: 350, monthly: 13000, yearly: 140000 },
        rating: 4.7,
        reviewCount: 41,
        city: 'Hyderabad',
        createdAt: '2025-02-15T10:00:00Z'
      },
      {
        id: 'helper_007',
        name: 'Geeta Thakur',
        email: 'geeta@example.com',
        password: 'helper123',
        phone: '+91 9800001007',
        role: 'helper',
        type: 'babysitter',
        experience: 4,
        skills: ['Infant Care', 'Feeding', 'Sleep Training', 'Safety Management'],
        bio: 'Specialized in infant care with focus on sleep training and developmental milestones. Calm, reliable, and experienced with newborns.',
        avatar: '',
        verified: true,
        documents: ['Aadhaar Card', 'Police Verification'],
        availability: { mon: true, tue: true, wed: true, thu: true, fri: true, sat: true, sun: false },
        preferredPlans: ['hourly', 'monthly'],
        pricing: { hourly: 350, monthly: 11000, yearly: 120000 },
        rating: 4.4,
        reviewCount: 18,
        city: 'Mumbai',
        createdAt: '2025-02-20T13:00:00Z'
      },
      {
        id: 'helper_008',
        name: 'Meena Rawat',
        email: 'meena@example.com',
        password: 'helper123',
        phone: '+91 9800001008',
        role: 'helper',
        type: 'maid',
        experience: 6,
        skills: ['Cleaning', 'Cooking', 'Childcare Support', 'Elderly Care'],
        bio: 'Versatile domestic helper capable of managing multiple household tasks. Experienced in both childcare and elderly care alongside regular cleaning duties.',
        avatar: '',
        verified: false,
        documents: ['Aadhaar Card'],
        availability: { mon: true, tue: true, wed: false, thu: true, fri: true, sat: true, sun: false },
        preferredPlans: ['monthly'],
        pricing: { hourly: 220, monthly: 7000, yearly: 75000 },
        rating: 4.3,
        reviewCount: 15,
        city: 'Delhi',
        createdAt: '2025-03-01T08:30:00Z'
      },
      {
        id: 'helper_009',
        name: 'Ritu Verma',
        email: 'ritu@example.com',
        password: 'helper123',
        phone: '+91 9800001009',
        role: 'helper',
        type: 'nanny',
        experience: 6,
        skills: ['Child Development', 'Meal Planning', 'Activity Planning', 'Health Monitoring'],
        bio: 'Professional nanny with focus on holistic child development. Creates structured daily routines and nutritious meal plans. Experienced with special needs children.',
        avatar: '',
        verified: true,
        documents: ['Aadhaar Card', 'Police Verification', 'Special Needs Training'],
        availability: { mon: true, tue: true, wed: true, thu: true, fri: true, sat: true, sun: false },
        preferredPlans: ['monthly', 'yearly'],
        pricing: { hourly: 450, monthly: 16000, yearly: 175000 },
        rating: 4.8,
        reviewCount: 36,
        city: 'Bangalore',
        createdAt: '2025-03-05T09:00:00Z'
      },
      {
        id: 'helper_010',
        name: 'Savita Chauhan',
        email: 'savita@example.com',
        password: 'helper123',
        phone: '+91 9800001010',
        role: 'helper',
        type: 'maid',
        experience: 3,
        skills: ['Cleaning', 'Dusting', 'Mopping', 'Bathroom Cleaning'],
        bio: 'Energetic and hardworking maid specializing in residential cleaning. Very thorough with bathroom and kitchen deep cleaning.',
        avatar: '',
        verified: false,
        documents: ['Aadhaar Card'],
        availability: { mon: true, tue: true, wed: true, thu: true, fri: true, sat: false, sun: false },
        preferredPlans: ['hourly', 'monthly'],
        pricing: { hourly: 180, monthly: 5500, yearly: 60000 },
        rating: 4.2,
        reviewCount: 9,
        city: 'Pune',
        createdAt: '2025-03-10T10:00:00Z'
      },
      {
        id: 'helper_011',
        name: 'Nirmala Joshi',
        email: 'nirmala@example.com',
        password: 'helper123',
        phone: '+91 9800001011',
        role: 'helper',
        type: 'babysitter',
        experience: 5,
        skills: ['Toddler Care', 'Play Supervision', 'Light Cooking', 'Bedtime Routine'],
        bio: 'Experienced babysitter who loves working with toddlers and pre-schoolers. Excellent at creating safe and fun environments for children.',
        avatar: '',
        verified: true,
        documents: ['Aadhaar Card', 'Police Verification'],
        availability: { mon: true, tue: true, wed: true, thu: false, fri: true, sat: true, sun: true },
        preferredPlans: ['hourly'],
        pricing: { hourly: 280, monthly: 9000, yearly: 95000 },
        rating: 4.6,
        reviewCount: 28,
        city: 'Hyderabad',
        createdAt: '2025-03-15T11:30:00Z'
      },
      {
        id: 'helper_012',
        name: 'Deepa Pandey',
        email: 'deepa@example.com',
        password: 'helper123',
        phone: '+91 9800001012',
        role: 'helper',
        type: 'maid',
        experience: 9,
        skills: ['Cooking', 'Baking', 'Kitchen Management', 'Meal Prep'],
        bio: 'Expert cook-maid specializing in North Indian, South Indian, and Continental cuisine. Can manage full kitchen operations and meal planning for families.',
        avatar: '',
        verified: true,
        documents: ['Aadhaar Card', 'Police Verification', 'Cooking Certificate'],
        availability: { mon: true, tue: true, wed: true, thu: true, fri: true, sat: true, sun: true },
        preferredPlans: ['monthly', 'yearly'],
        pricing: { hourly: 300, monthly: 10000, yearly: 110000 },
        rating: 4.7,
        reviewCount: 52,
        city: 'Mumbai',
        createdAt: '2025-03-20T07:30:00Z'
      },
      {
        id: 'helper_013',
        name: 'Sushma Reddy',
        email: 'sushma@example.com',
        password: 'helper123',
        phone: '+91 9800001013',
        role: 'helper',
        type: 'nanny',
        experience: 8,
        skills: ['Newborn Care', 'Breastfeeding Support', 'Post-Partum Care', 'Night Duty'],
        bio: 'Specialized newborn and post-partum nanny. Trained in breastfeeding support, newborn sleep patterns, and postnatal care for mothers.',
        avatar: '',
        verified: true,
        documents: ['Aadhaar Card', 'Police Verification', 'Nursing Certificate'],
        availability: { mon: true, tue: true, wed: true, thu: true, fri: true, sat: true, sun: true },
        preferredPlans: ['monthly'],
        pricing: { hourly: 500, monthly: 18000, yearly: 200000 },
        rating: 4.9,
        reviewCount: 44,
        city: 'Delhi',
        createdAt: '2025-03-25T09:00:00Z'
      },
      {
        id: 'helper_014',
        name: 'Asha Pillai',
        email: 'asha@example.com',
        password: 'helper123',
        phone: '+91 9800001014',
        role: 'helper',
        type: 'babysitter',
        experience: 2,
        skills: ['Child Supervision', 'Homework Help', 'Outdoor Activities', 'Arts & Crafts'],
        bio: 'Young and energetic babysitter who connects well with school-age children. Great at homework help and organizing creative activities.',
        avatar: '',
        verified: false,
        documents: ['Aadhaar Card'],
        availability: { mon: false, tue: false, wed: true, thu: true, fri: true, sat: true, sun: true },
        preferredPlans: ['hourly'],
        pricing: { hourly: 200, monthly: 7000, yearly: 75000 },
        rating: 4.1,
        reviewCount: 7,
        city: 'Bangalore',
        createdAt: '2025-04-01T14:00:00Z'
      },
      {
        id: 'helper_015',
        name: 'Radha Kumari',
        email: 'radha@example.com',
        password: 'helper123',
        phone: '+91 9800001015',
        role: 'helper',
        type: 'maid',
        experience: 15,
        skills: ['Complete Household Management', 'Cooking', 'Cleaning', 'Laundry', 'Guest Management'],
        bio: 'Most experienced helper on the platform with 15 years of service. Expert in complete household management including event preparation and guest handling.',
        avatar: '',
        verified: true,
        documents: ['Aadhaar Card', 'Police Verification', 'Multiple Reference Letters'],
        availability: { mon: true, tue: true, wed: true, thu: true, fri: true, sat: true, sun: false },
        preferredPlans: ['monthly', 'yearly'],
        pricing: { hourly: 400, monthly: 14000, yearly: 150000 },
        rating: 5.0,
        reviewCount: 92,
        city: 'Mumbai',
        createdAt: '2025-04-05T08:00:00Z'
      }
    ];

    // Bookings
    const bookings = [
      {
        id: 'booking_001',
        userId: 'user_001',
        helperId: 'helper_001',
        serviceType: 'maid',
        plan: 'monthly',
        startDate: '2025-06-01',
        endDate: '2025-06-30',
        status: 'active',
        totalAmount: 8000,
        specialRequirements: 'Please focus on kitchen cleaning and cooking lunch.',
        createdAt: '2025-05-25T10:00:00Z'
      },
      {
        id: 'booking_002',
        userId: 'user_002',
        helperId: 'helper_003',
        serviceType: 'nanny',
        plan: 'monthly',
        startDate: '2025-06-01',
        endDate: '2025-06-30',
        status: 'active',
        totalAmount: 15000,
        specialRequirements: 'Two children ages 4 and 7. Need help with homework and meals.',
        createdAt: '2025-05-28T14:00:00Z'
      },
      {
        id: 'booking_003',
        userId: 'user_003',
        helperId: 'helper_004',
        serviceType: 'babysitter',
        plan: 'hourly',
        startDate: '2025-06-15',
        endDate: '2025-06-15',
        status: 'completed',
        totalAmount: 1500,
        specialRequirements: 'Evening babysitting from 6 PM to 11 PM.',
        createdAt: '2025-06-10T16:00:00Z'
      },
      {
        id: 'booking_004',
        userId: 'user_004',
        helperId: 'helper_005',
        serviceType: 'maid',
        plan: 'yearly',
        startDate: '2025-01-01',
        endDate: '2025-12-31',
        status: 'active',
        totalAmount: 130000,
        specialRequirements: 'Full-time household management including cooking.',
        createdAt: '2024-12-20T09:00:00Z'
      },
      {
        id: 'booking_005',
        userId: 'user_001',
        helperId: 'helper_007',
        serviceType: 'babysitter',
        plan: 'hourly',
        startDate: '2025-06-20',
        endDate: '2025-06-20',
        status: 'pending',
        totalAmount: 1050,
        specialRequirements: 'Need babysitter for 3 hours on Saturday evening.',
        createdAt: '2025-06-18T11:00:00Z'
      },
      {
        id: 'booking_006',
        userId: 'user_005',
        helperId: 'helper_006',
        serviceType: 'nanny',
        plan: 'monthly',
        startDate: '2025-05-01',
        endDate: '2025-05-31',
        status: 'completed',
        totalAmount: 13000,
        specialRequirements: 'After-school care for 6-year-old.',
        createdAt: '2025-04-25T08:00:00Z'
      },
      {
        id: 'booking_007',
        userId: 'user_002',
        helperId: 'helper_012',
        serviceType: 'maid',
        plan: 'monthly',
        startDate: '2025-06-01',
        endDate: '2025-06-30',
        status: 'active',
        totalAmount: 10000,
        specialRequirements: 'Cooking only - need breakfast, lunch, and dinner preparation.',
        createdAt: '2025-05-27T10:00:00Z'
      },
      {
        id: 'booking_008',
        userId: 'user_003',
        helperId: 'helper_009',
        serviceType: 'nanny',
        plan: 'monthly',
        startDate: '2025-04-01',
        endDate: '2025-04-30',
        status: 'completed',
        totalAmount: 16000,
        specialRequirements: 'Full-time nanny for special needs child.',
        createdAt: '2025-03-25T09:00:00Z'
      },
      {
        id: 'booking_009',
        userId: 'user_004',
        helperId: 'helper_002',
        serviceType: 'maid',
        plan: 'monthly',
        startDate: '2025-06-01',
        endDate: '2025-06-30',
        status: 'cancelled',
        totalAmount: 6500,
        specialRequirements: 'General cleaning.',
        createdAt: '2025-05-20T15:00:00Z'
      },
      {
        id: 'booking_010',
        userId: 'user_005',
        helperId: 'helper_011',
        serviceType: 'babysitter',
        plan: 'hourly',
        startDate: '2025-06-25',
        endDate: '2025-06-25',
        status: 'pending',
        totalAmount: 840,
        specialRequirements: 'Babysitting for 3 hours during a dinner party.',
        createdAt: '2025-06-22T12:00:00Z'
      }
    ];

    // Reviews
    const reviews = [
      {
        id: 'review_001',
        bookingId: 'booking_003',
        userId: 'user_003',
        helperId: 'helper_004',
        rating: 5,
        comment: 'Pooja was absolutely wonderful with my baby! She was punctual, gentle, and kept my little one entertained the entire evening. Would definitely book again.',
        createdAt: '2025-06-16T10:00:00Z'
      },
      {
        id: 'review_002',
        bookingId: 'booking_006',
        userId: 'user_005',
        helperId: 'helper_006',
        rating: 5,
        comment: 'Anjali is an excellent nanny. My daughter loves her and has shown great improvement in studies since Anjali started helping with homework. Highly recommended!',
        createdAt: '2025-06-02T14:00:00Z'
      },
      {
        id: 'review_003',
        bookingId: 'booking_008',
        userId: 'user_003',
        helperId: 'helper_009',
        rating: 5,
        comment: 'Ritu is incredibly professional and caring. She understood our childs special needs perfectly and created a wonderful daily routine. We are grateful!',
        createdAt: '2025-05-02T11:00:00Z'
      },
      {
        id: 'review_004',
        bookingId: 'booking_001',
        userId: 'user_001',
        helperId: 'helper_001',
        rating: 4,
        comment: 'Sunita has been great overall. Her cooking is excellent and she keeps the kitchen spotless. Only minor issue is sometimes arriving 10 minutes late.',
        createdAt: '2025-06-20T09:00:00Z'
      },
      {
        id: 'review_005',
        bookingId: 'booking_004',
        userId: 'user_004',
        helperId: 'helper_005',
        rating: 5,
        comment: 'Lakshmi is a treasure! She manages our entire household flawlessly. From cooking delicious meals to keeping the house immaculate - she does it all with a smile.',
        createdAt: '2025-06-15T16:00:00Z'
      }
    ];

    // Complaints
    const complaints = [
      {
        id: 'complaint_001',
        bookingId: 'booking_009',
        userId: 'user_004',
        subject: 'Service not as described',
        description: 'The helper was frequently unavailable during agreed hours and the quality of cleaning was below expectations. I had to cancel the booking.',
        status: 'resolved',
        adminResponse: 'We apologize for the inconvenience. A full refund has been processed and the helpers profile has been reviewed.',
        createdAt: '2025-05-25T10:00:00Z'
      },
      {
        id: 'complaint_002',
        bookingId: 'booking_002',
        userId: 'user_002',
        subject: 'Schedule change without notice',
        description: 'The nanny changed her working hours without informing us first. This caused inconvenience as we had to rearrange our work schedules.',
        status: 'in-progress',
        adminResponse: '',
        createdAt: '2025-06-10T14:30:00Z'
      }
    ];

    // Save all data
    this.save('users', [adminUser, ...users]);
    this.save('helpers', helpers);
    this.save('bookings', bookings);
    this.save('reviews', reviews);
    this.save('complaints', complaints);
  }
}

// Global store instance
const store = new DataStore();
