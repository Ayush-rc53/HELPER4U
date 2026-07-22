/* ============================================
   HELPER4U — Landing Page (Enhanced Animations)
   ============================================ */

async function renderLandingPage() {
  const container = document.getElementById('page-content');
  if (!container) return;

  container.className = 'page-content';
  
  // Set up public layouts
  container.innerHTML = `
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="mesh-bg">
        <div class="mesh-blob primary"></div>
        <div class="mesh-blob secondary"></div>
        <div class="mesh-blob accent"></div>
      </div>

      <!-- Interior background image layer -->
      <div class="hero-interior-bg"></div>

      <!-- Animated decorative blobs -->
      <div class="hero-blob hero-blob-1 morph-blob"></div>
      <div class="hero-blob hero-blob-2 morph-blob"></div>
      <div class="hero-blob hero-blob-3 morph-blob"></div>

      <!-- Floating particles -->
      <div class="floating-particles" id="hero-particles"></div>

      <div class="container" style="position: relative; z-index: 3;">
        <div class="hero-grid">
          <div class="hero-content fade-in">
            <span class="section-badge" style="background: rgba(255,255,255,0.1); color: var(--color-primary-light); border: 1px solid rgba(255,255,255,0.2);">✨ Verified Domestic Help</span>
            <h1 class="text-reveal-hero">Find Trusted, Verified Helpers for Your Home</h1>
            <p class="hero-subtitle">Connecting households with verified maids, babysitters, and nannies. Flexible hourly, monthly, and yearly service plans to suit your needs.</p>
            <div class="hero-cta">
              <a href="#/browse" class="btn btn-primary btn-lg btn-shine">Find a Helper</a>
              <a href="#/register" class="btn btn-outline btn-lg" style="color: white; border-color: white;">Join as a Helper</a>
            </div>
            <div class="hero-stats">
              <div class="hero-stat-item">
                <h3 class="counter" data-target="1200">0</h3>
                <p>Happy Families</p>
              </div>
              <div class="hero-stat-item" style="border-left: 1px solid rgba(255,255,255,0.2); padding-left: 40px;">
                <h3 class="counter" data-target="450">0</h3>
                <p>Verified Helpers</p>
              </div>
              <div class="hero-stat-item" style="border-left: 1px solid rgba(255,255,255,0.2); padding-left: 40px;">
                <h3>4.8★</h3>
                <p>Average Rating</p>
              </div>
            </div>
          </div>
          <div class="hero-visual">
            <div class="hero-card-stack">
              <div class="hero-float-card hover-lift">
                <div style="display: flex; align-items: center; gap: 12px;">
                  <div class="avatar" style="background: var(--color-success);">SD</div>
                  <div>
                    <h5 style="margin: 0; font-size: 14px;">Sunita Devi</h5>
                    <span class="badge badge-success" style="font-size: 10px; padding: 2px 6px;">🧹 Maid</span>
                  </div>
                  <span class="badge badge-verified" style="margin-left: auto;">✓ Verified</span>
                </div>
              </div>
              <div class="hero-float-card hover-lift">
                <div style="display: flex; align-items: center; gap: 12px;">
                  <div class="avatar" style="background: var(--color-secondary);">RS</div>
                  <div>
                    <h5 style="margin: 0; font-size: 14px;">Rekha Sharma</h5>
                    <span class="badge badge-primary" style="font-size: 10px; padding: 2px 6px;">👶 Nanny</span>
                  </div>
                  <span class="badge badge-verified" style="margin-left: auto;">✓ Verified</span>
                </div>
              </div>
              <div class="hero-float-card hover-lift" style="background: rgba(255, 255, 255, 0.9);">
                <div style="display: flex; align-items: center; gap: 8px; font-weight: 600; color: var(--color-success);">
                  <span>🛡️</span> Police Background Verified
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Showcase -->
    <section class="section">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-badge">Our Services</span>
          <h2>Professional Helpers to Meet Every Need</h2>
          <p>Choose from our range of services with transparent profiles and background verification.</p>
        </div>
        <div class="service-cards stagger-appear reveal">
          <div class="service-type-card tilt-card" onclick="router.navigate('/browse?type=maid')">
            <div class="service-type-icon wiggle-hover">🧹</div>
            <h4>House Maids</h4>
            <p>Cleaning, cooking, washing, dusting, and general household upkeep. Available for flexible slots.</p>
            <span class="btn btn-ghost btn-sm underline-expand" style="margin-top: 16px; color: var(--color-primary);">Browse Maids →</span>
          </div>
          <div class="service-type-card tilt-card" onclick="router.navigate('/browse?type=babysitter')">
            <div class="service-type-icon wiggle-hover">👶</div>
            <h4>Babysitters</h4>
            <p>Gentle care, feeding, play coordination, and safety monitoring for infants and children.</p>
            <span class="btn btn-ghost btn-sm underline-expand" style="margin-top: 16px; color: var(--color-primary);">Browse Babysitters →</span>
          </div>
          <div class="service-type-card tilt-card" onclick="router.navigate('/browse?type=nanny')">
            <div class="service-type-icon wiggle-hover">👩‍👧‍👦</div>
            <h4>Professional Nannies</h4>
            <p>Long-term care, infant developmental milestones guidance, educational assistance, and nursery support.</p>
            <span class="btn btn-ghost btn-sm underline-expand" style="margin-top: 16px; color: var(--color-primary);">Browse Nannies →</span>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works Section -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-badge">How It Works</span>
          <h2>Simple 4-Step Process to Hire</h2>
          <p>Get a trusted companion for your home in just a few minutes.</p>
        </div>
        <div class="steps-grid stagger-appear reveal">
          <div class="step-card">
            <div class="step-number breathe">1</div>
            <h4>Browse & Filter</h4>
            <p>Search by type, experience, rating, or location to find the perfect match.</p>
          </div>
          <div class="step-card">
            <div class="step-number breathe">2</div>
            <h4>View Verified Profiles</h4>
            <p>Check ratings, background documents, verified badges, and reviews.</p>
          </div>
          <div class="step-card">
            <div class="step-number breathe">3</div>
            <h4>Select Your Plan</h4>
            <p>Choose flexible hourly, monthly, or yearly subscription options.</p>
          </div>
          <div class="step-card">
            <div class="step-number breathe">4</div>
            <h4>Confirm Booking</h4>
            <p>Send a request. Once accepted, your service starts as scheduled!</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing Comparison Section -->
    <section class="section">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-badge">Flexible Pricing</span>
          <h2>Subscription Plans to Match Your Lifestyle</h2>
          <p>Standardized rates and transparent terms. No hidden agent fees.</p>
        </div>
        <div class="pricing-grid stagger-appear reveal">
          <div class="pricing-card hover-lift">
            <div class="pricing-icon wiggle-hover">🕒</div>
            <h3>Hourly Plan</h3>
            <div class="pricing-amount">₹200<span style="font-size: 16px; font-weight: normal; color: var(--color-dark-400);"> / hour</span></div>
            <p>Best for occasional needs, deep cleaning, or temporary baby sitting.</p>
            <ul class="pricing-features">
              <li class="pricing-feature"><span class="check">✓</span> Pay-as-you-go flexibility</li>
              <li class="pricing-feature"><span class="check">✓</span> Minimum booking: 3 hours</li>
              <li class="pricing-feature"><span class="check">✓</span> Verified profile access</li>
              <li class="pricing-feature"><span class="check">✓</span> Free cancellation up to 4h</li>
            </ul>
            <a href="#/browse" class="btn btn-outline w-full">Book Hourly</a>
          </div>

          <div class="pricing-card featured hover-lift glow">
            <div class="pricing-badge"><span class="badge badge-primary">MOST POPULAR</span></div>
            <div class="pricing-icon wiggle-hover">📅</div>
            <h3>Monthly Plan</h3>
            <div class="pricing-amount">₹8,000<span style="font-size: 16px; font-weight: normal; color: var(--color-dark-400);"> / month</span></div>
            <p>Ideal for regular, daily help for household tasks or working parents.</p>
            <ul class="pricing-features">
              <li class="pricing-feature"><span class="check">✓</span> Dedicated helper everyday</li>
              <li class="pricing-feature"><span class="check">✓</span> Standardized working hours</li>
              <li class="pricing-feature"><span class="check">✓</span> 1-for-1 replacement guarantee</li>
              <li class="pricing-feature"><span class="check">✓</span> Weekly progress reporting</li>
            </ul>
            <a href="#/browse" class="btn btn-primary btn-shine w-full">Subscribe Monthly</a>
          </div>

          <div class="pricing-card hover-lift">
            <div class="pricing-icon wiggle-hover">🏆</div>
            <h3>Yearly Subscription</h3>
            <div class="pricing-amount">₹85,000<span style="font-size: 16px; font-weight: normal; color: var(--color-dark-400);"> / year</span></div>
            <p>Ultimate convenience for long-term domestic nannies or chefs.</p>
            <ul class="pricing-features">
              <li class="pricing-feature"><span class="check">✓</span> Save up to 15% annually</li>
              <li class="pricing-feature"><span class="check">✓</span> Dedicated relationship manager</li>
              <li class="pricing-feature"><span class="check">✓</span> Unlimited free replacements</li>
              <li class="pricing-feature"><span class="check">✓</span> Complimentary deep clean (x2)</li>
            </ul>
            <a href="#/browse" class="btn btn-outline w-full">Subscribe Yearly</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Us / Trust Section -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-badge">Why Choose Helper4U</span>
          <h2>Safety, Trust, and Reliability</h2>
          <p>We go above and beyond to ensure your household is in safe hands.</p>
        </div>
        <div class="grid grid-cols-3 gap-8 stagger-appear reveal">
          <div class="card hover-lift text-center" style="padding: 32px 24px;">
            <div class="avatar avatar-xl" style="margin: 0 auto 24px; background: var(--color-success-50); color: var(--color-success);">🛡️</div>
            <h4 style="margin-bottom: 12px;">Verified Profiles</h4>
            <p style="font-size: 14px;">Every helper undergoes rigorous ID and police background checks before joining.</p>
          </div>
          <div class="card hover-lift text-center" style="padding: 32px 24px;">
            <div class="avatar avatar-xl" style="margin: 0 auto 24px; background: var(--color-primary-50); color: var(--color-primary);">⭐</div>
            <h4 style="margin-bottom: 12px;">Quality Assured</h4>
            <p style="font-size: 14px;">Continuous rating system ensures only the highest quality helpers remain active.</p>
          </div>
          <div class="card hover-lift text-center" style="padding: 32px 24px;">
            <div class="avatar avatar-xl" style="margin: 0 auto 24px; background: var(--color-secondary-50); color: var(--color-secondary);">🔄</div>
            <h4 style="margin-bottom: 12px;">Free Replacements</h4>
            <p style="font-size: 14px;">Not a perfect match? We offer hassle-free replacements on monthly/yearly plans.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section class="section">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-badge">Happy Families</span>
          <h2>Don't Just Take Our Word For It</h2>
          <p>See what other households are saying about their Helper4U experience.</p>
        </div>
        <div class="testimonial-carousel stagger-appear reveal" id="landing-testimonials">
          <!-- Dynamically populated -->
        </div>
      </div>
    </section>

    <!-- Trust Marquee Section -->
    <section class="trust-marquee">
      <div class="trust-marquee-content">
        <!-- Replicating logos twice for seamless scroll loop -->
        <img src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" alt="Partner">
        <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Partner">
        <img src="https://upload.wikimedia.org/wikipedia/commons/b/b9/Slack_Technologies_Logo.svg" alt="Partner">
        <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" alt="Partner">
        <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Partner">
        <img src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" alt="Partner">
        <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Partner">
        <img src="https://upload.wikimedia.org/wikipedia/commons/b/b9/Slack_Technologies_Logo.svg" alt="Partner">
        <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" alt="Partner">
        <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Partner">
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <h3>Helper4U</h3>
            <p>Connecting households with verified, reliable domestic helpers. A platform built on safety, trust, and standardized care.</p>
          </div>
          <div class="footer-col">
            <h5>Quick Links</h5>
            <a href="#/" class="footer-link underline-expand">Home</a>
            <a href="#/browse" class="footer-link underline-expand">Find Helpers</a>
            <a href="#/login" class="footer-link underline-expand">Login</a>
            <a href="#/register" class="footer-link underline-expand">Sign Up</a>
          </div>
          <div class="footer-col">
            <h5>Contact</h5>
            <p style="font-size: 13px; color: var(--color-dark-400); margin-bottom: 8px;">📧 support@helper4u.com</p>
            <p style="font-size: 13px; color: var(--color-dark-400);">📞 +91 1800 420 4200</p>
          </div>
          <div class="footer-col">
            <h5>Reset Platform</h5>
            <p style="font-size: 13px; color: var(--color-dark-400); margin-bottom: 12px;">Reset the demo site data to clean state.</p>
            <button class="btn btn-outline btn-sm" onclick="resetPlatformData()" style="color: white; border-color: rgba(255,255,255,0.2);">Reset Platform</button>
          </div>
        </div>
          <div class="footer-bottom">
          <p>© <span id="current-year"></span> Helper4U Service Management Platform. All rights reserved.</p>
          <div class="footer-social">
            <a href="#" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="#" aria-label="Twitter">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </a>
            <a href="#" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>

    <!-- Back to Top Button -->
    <div id="back-to-top" class="back-to-top" onclick="window.scrollTo({top: 0, behavior: 'smooth'})">
      ↑
    </div>
  `;

  // Generate floating particles in the hero
  generateParticles('hero-particles', 20);

  // Animate counters
  animateCounters();

  // Load testimonials
  loadTestimonials();

  // Init scroll reveal observer
  initScrollReveal();

  // Init back to top
  initBackToTop();

  // Set current year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

function loadTestimonials() {
  const container = document.getElementById('landing-testimonials');
  if (!container) return;

  const reviews = store.getAll('reviews').filter(r => r.rating >= 4).slice(0, 5);
  
  if (reviews.length === 0) {
    container.innerHTML = '<p class="text-center" style="width: 100%; color: var(--color-dark-400);">More reviews coming soon.</p>';
    return;
  }

  container.innerHTML = reviews.map(review => {
    const user = store.getById('users', review.userId);
    const userName = user?.name || 'Happy Customer';
    const initials = auth.getInitials(userName);
    const color = auth.getAvatarColor(userName);
    const stars = renderStars(review.rating);

    return `
      <div class="card testimonial-card hover-lift">
        <div style="margin-bottom: 16px;">${stars}</div>
        <p class="quote">"${review.comment}"</p>
        <div class="testimonial-author">
          <div class="avatar avatar-sm" style="background:${color};">${initials}</div>
          <div>
            <div class="testimonial-author-name">${userName}</div>
            <div class="testimonial-author-title">Verified Household</div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });
}

/* ---- Floating Particles Generator ---- */
function generateParticles(containerId, count) {
  const container = document.getElementById(containerId);
  if (!container) return;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    const size = Math.random() * 6 + 2;
    const colors = [
      'rgba(249,115,22,0.4)',
      'rgba(59,130,246,0.3)',
      'rgba(16,185,129,0.3)',
      'rgba(251,191,36,0.3)',
      'rgba(255,255,255,0.2)'
    ];
    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 12 + 8}s;
      animation-delay: ${Math.random() * 10}s;
    `;
    container.appendChild(particle);
  }
}

/* ---- Counter Animation ---- */
function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const suffix = '+';
    const duration = 2000;
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = target / steps;
    let current = 0;

    const updateCounter = () => {
      current += increment;
      if (current >= target) {
        counter.textContent = target.toLocaleString() + suffix;
        return;
      }
      counter.textContent = Math.floor(current).toLocaleString() + suffix;
      requestAnimationFrame(() => setTimeout(updateCounter, stepTime));
    };

    // Start counter when visible
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        updateCounter();
        observer.disconnect();
      }
    }, { threshold: 0.5 });

    observer.observe(counter);
  });
}

/* ---- Scroll Reveal Observer ---- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-appear');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Don't unobserve — let it stay revealed
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}
