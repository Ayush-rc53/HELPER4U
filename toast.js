/* ============================================
   HELPER4U — Toast Notification System
   ============================================ */

class Toast {
  constructor() {
    this.container = null;
    this.init();
  }

  init() {
    if (document.getElementById('toast-container')) return;
    this.container = document.createElement('div');
    this.container.id = 'toast-container';
    this.container.style.cssText = `
      position: fixed;
      top: 88px;
      right: 20px;
      z-index: 500;
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-width: 380px;
      width: 100%;
      pointer-events: none;
    `;
    document.body.appendChild(this.container);
  }

  show(message, type = 'info', duration = 4000) {
    if (!this.container) this.init();

    const toast = document.createElement('div');
    toast.className = 'toast-enter';
    toast.style.cssText = `
      pointer-events: auto;
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 16px;
      border-radius: 12px;
      background: white;
      box-shadow: 0 20px 25px -5px rgba(0,0,0,0.08), 0 8px 10px -6px rgba(0,0,0,0.04);
      border: 1px solid #e2e8f0;
      position: relative;
      overflow: hidden;
    `;

    const icons = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ'
    };

    const colors = {
      success: '#10b981',
      error: '#ef4444',
      warning: '#f59e0b',
      info: '#3b82f6'
    };

    const bgColors = {
      success: '#b8a73aff',
      error: '#fef2f2',
      warning: '#fffbeb',
      info: '#eff6ff'
    };

    toast.innerHTML = `
      <div style="width:32px;height:32px;border-radius:8px;background:${bgColors[type]};color:${colors[type]};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;flex-shrink:0;">${icons[type]}</div>
      <div style="flex:1;padding-top:4px;">
        <p style="font-size:14px;font-weight:500;color:#0f172a;margin:0;line-height:1.4;">${message}</p>
      </div>
      <button onclick="this.closest('.toast-enter,.toast-exit').remove()" style="flex-shrink:0;width:24px;height:24px;display:flex;align-items:center;justify-content:center;border:none;background:none;color:#94a3b8;cursor:pointer;font-size:16px;border-radius:4px;">&times;</button>
      <div class="toast-progress" style="background:${colors[type]};animation-duration:${duration}ms;"></div>
    `;

    this.container.appendChild(toast);

    setTimeout(() => {
      toast.classList.remove('toast-enter');
      toast.classList.add('toast-exit');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  success(message, duration) { this.show(message, 'success', duration); }
  error(message, duration) { this.show(message, 'error', duration); }
  warning(message, duration) { this.show(message, 'warning', duration); }
  info(message, duration) { this.show(message, 'info', duration); }
}

const toast = new Toast();
