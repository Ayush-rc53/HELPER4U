/* ============================================
   HELPER4U — Browse & Search Helpers Page
   ============================================ */

let currentFilters = {
  type: [],
  minExperience: '',
  minRating: '',
  verified: false,
  city: '',
  search: ''
};

async function renderBrowseHelpersPage(params = {}) {
  const container = document.getElementById('page-content');
  if (!container) return;

  container.className = 'page-content';
  
  // Set up default filters from query params
  if (params.type && !currentFilters.type.includes(params.type)) {
    currentFilters.type = [params.type];
  }

  // HTML layout skeleton
  container.innerHTML = `
    <div class="container" style="padding: 40px var(--space-6);">
      <div style="margin-bottom: 32px;">
        <h1 style="font-size: 28px; font-weight: 800; color: var(--color-dark); margin-bottom: 8px;">Explore Professional Helpers</h1>
        <p style="color: var(--color-dark-400);">Browse through verified profiles, ratings, and choose a subscription plan.</p>
      </div>

      <div style="margin-bottom: 24px;">
        <div class="search-bar">
          <span class="search-icon">🔍</span>
          <input type="text" class="form-input" id="search-helpers-input" placeholder="Search by name, skills, bio..." value="${currentFilters.search}" oninput="handleSearchInput(event)">
        </div>
      </div>

      <div class="browse-layout">
        <!-- Sidebar filters -->
        <aside class="browse-filters" id="filters-container">
          ${renderFilterPanel(currentFilters)}
        </aside>

        <!-- Main listings area -->
        <div>
          <div class="browse-results-header">
            <span class="browse-results-count" id="results-count-display">Loading helpers...</span>
            <div class="sort-select">
              <label for="helper-sort">Sort by</label>
              <select id="helper-sort" onchange="applySorting()">
                <option value="rating">Highest Rating</option>
                <option value="experience">Experience</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div class="helpers-grid" id="helpers-grid-container">
            <!-- Dynamically populated -->
          </div>
        </div>
      </div>
    </div>
  `;

  // Fetch and display results
  displayHelpers();
}

function displayHelpers() {
  const grid = document.getElementById('helpers-grid-container');
  const countDisplay = document.getElementById('results-count-display');
  if (!grid) return;

  grid.innerHTML = Array(6).fill(0).map(() => renderHelperCardSkeleton()).join('');

  setTimeout(() => {
    const helpers = store.query('helpers', currentFilters);
    const sortedHelpers = sortHelpersList(helpers);

    countDisplay.innerHTML = `Found <strong>${sortedHelpers.length}</strong> helper${sortedHelpers.length === 1 ? '' : 's'}`;

    if (sortedHelpers.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-icon">🔎</div>
          <h3>No helpers matched your filters</h3>
          <p>Try widening your search terms, selecting a different city, or clearing active filters.</p>
          <button class="btn btn-primary btn-sm" onclick="clearFilters()">Reset All Filters</button>
        </div>
      `;
    } else {
      grid.innerHTML = sortedHelpers.map(h => renderHelperCard(h)).join('');
    }
  }, 300);
}

function sortHelpersList(helpers) {
  const sortBy = document.getElementById('helper-sort')?.value || 'rating';
  
  return [...helpers].sort((a, b) => {
    if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
    if (sortBy === 'experience') return (b.experience || 0) - (a.experience || 0);
    if (sortBy === 'price-low') return (a.pricing?.hourly || 0) - (b.pricing?.hourly || 0);
    if (sortBy === 'price-high') return (b.pricing?.hourly || 0) - (a.pricing?.hourly || 0);
    return 0;
  });
}

function handleSearchInput(e) {
  currentFilters.search = e.target.value.trim();
  displayHelpers();
}

function applyFilters() {
  // Read checkbox categories
  const checkboxes = document.querySelectorAll('input[name="type"]:checked');
  currentFilters.type = Array.from(checkboxes).map(cb => cb.value);

  // Read dropdown / inputs
  currentFilters.minExperience = document.getElementById('filter-experience')?.value || '';
  currentFilters.verified = document.getElementById('filter-verified')?.checked || false;
  currentFilters.city = document.getElementById('filter-city')?.value || '';

  displayHelpers();
}

function setRatingFilter(rating) {
  currentFilters.minRating = currentFilters.minRating === rating ? '' : rating;
  
  // Re-render filters panel to reflect the active rating pill
  const sidebar = document.getElementById('filters-container');
  if (sidebar) {
    sidebar.innerHTML = renderFilterPanel(currentFilters);
  }
  displayHelpers();
}

function applySorting() {
  displayHelpers();
}

function clearFilters() {
  currentFilters = {
    type: [],
    minExperience: '',
    minRating: '',
    verified: false,
    city: '',
    search: ''
  };

  const searchInput = document.getElementById('search-helpers-input');
  if (searchInput) searchInput.value = '';

  const sidebar = document.getElementById('filters-container');
  if (sidebar) {
    sidebar.innerHTML = renderFilterPanel(currentFilters);
  }

  displayHelpers();
}
