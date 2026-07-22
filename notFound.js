/* ============================================
   HELPER4U — 404 Not Found Page
   ============================================ */

async function renderNotFoundPage() {
  const container = document.getElementById('page-content');
  if (!container) return;

  container.className = 'page-content';
  
  container.innerHTML = `
    <div class="not-found-page">
      <div>
        <div class="not-found-icon">🧭</div>
        <h1 style="font-size: 48px; font-weight: 800; color: var(--color-dark); margin-bottom: 16px;">Page Not Found</h1>
        <p style="font-size: 18px; color: var(--color-dark-400); margin-bottom: 32px; max-width: 500px; margin-left: auto; margin-right: auto;">
          Oops! The page you're looking for doesn't exist, has been moved, or you don't have access to it.
        </p>
        <div style="display: flex; gap: 16px; justify-content: center;">
          <a href="#/" class="btn btn-primary btn-lg">Go to Home</a>
          <button class="btn btn-outline btn-lg" onclick="window.history.back()">Go Back</button>
        </div>
      </div>
    </div>
  `;
}
