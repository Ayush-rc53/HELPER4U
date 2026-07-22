/* ============================================
   HELPER4U — SPA Hash Router
   ============================================ */

class Router {
  constructor() {
    this.routes = {};
    this.currentRoute = null;
    this.beforeHooks = [];
    this.afterHooks = [];
    
    window.addEventListener('hashchange', () => this.handleRoute());
    window.addEventListener('load', () => this.handleRoute());
  }

  addRoute(path, handler, options = {}) {
    this.routes[path] = { handler, ...options };
  }

  setFallback(handler) {
    this.fallbackRoute = { handler };
  }

  beforeEach(hook) {
    this.beforeHooks.push(hook);
  }

  afterEach(hook) {
    this.afterHooks.push(hook);
  }

  navigate(path) {
    window.location.hash = path;
  }

  getHash() {
    return window.location.hash.slice(1) || '/';
  }

  getParams() {
    const hash = this.getHash();
    const url = new URL(hash, 'http://dummy');
    const params = {};
    url.searchParams.forEach((value, key) => {
      params[key] = value;
    });
    return params;
  }

  getPath() {
    const hash = this.getHash();
    return hash.split('?')[0];
  }

  matchRoute(path) {
    // Exact match
    if (this.routes[path]) {
      return { route: this.routes[path], params: {} };
    }

    // Pattern matching (e.g., /helper/:id)
    for (const [pattern, route] of Object.entries(this.routes)) {
      const patternParts = pattern.split('/');
      const pathParts = path.split('/');

      if (patternParts.length !== pathParts.length) continue;

      const params = {};
      let match = true;

      for (let i = 0; i < patternParts.length; i++) {
        if (patternParts[i].startsWith(':')) {
          params[patternParts[i].slice(1)] = pathParts[i];
        } else if (patternParts[i] !== pathParts[i]) {
          match = false;
          break;
        }
      }

      if (match) {
        return { route, params };
      }
    }

    return null;
  }

  async handleRoute() {
    const path = this.getPath();
    const queryParams = this.getParams();
    let matched = this.matchRoute(path);

    if (!matched) {
      if (this.fallbackRoute) {
        matched = { route: this.fallbackRoute, params: {} };
      } else {
        this.navigate('/');
        return;
      }
    }

    const { route, params } = matched;

    // Run before hooks
    for (const hook of this.beforeHooks) {
      const result = await hook(path, route);
      if (result === false) return;
    }

    // Page transition
    const appContent = document.getElementById('page-content');
    if (appContent && this.currentRoute) {
      appContent.classList.add('page-exit');
      await new Promise(resolve => setTimeout(resolve, 200));
      appContent.classList.remove('page-exit');
    }

    // Execute route handler
    this.currentRoute = path;
    await route.handler({ ...params, ...queryParams });

    // Page enter animation
    if (appContent) {
      appContent.classList.add('page-enter');
      setTimeout(() => appContent.classList.remove('page-enter'), 400);
    }

    // Run after hooks
    for (const hook of this.afterHooks) {
      await hook(path, route);
    }

    // Scroll to top
    window.scrollTo(0, 0);
  }
}

// Global router instance
const router = new Router();
