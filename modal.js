/* ============================================
   HELPER4U — Modal Component
   ============================================ */

class Modal {
  static show({ title, content, footer, size = 'md', onClose } = {}) {
    // Remove existing modal
    Modal.close();

    const sizes = {
      sm: '400px',
      md: '560px',
      lg: '720px',
      xl: '900px'
    };

    const backdrop = document.createElement('div');
    backdrop.id = 'modal-backdrop';
    backdrop.className = 'modal-backdrop-enter';
    backdrop.style.cssText = `
      position: fixed;
      inset: 0;
      background: rgba(15,23,42,0.5);
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
      z-index: 400;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    `;

    const modal = document.createElement('div');
    modal.className = 'modal-enter';
    modal.style.cssText = `
      background: white;
      border-radius: 16px;
      box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25);
      width: 100%;
      max-width: ${sizes[size]};
      max-height: 85vh;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    `;

    let html = '';

    if (title) {
      html += `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:20px 24px;border-bottom:1px solid #e2e8f0;">
          <h4 style="font-family:'Outfit',sans-serif;font-size:18px;font-weight:700;color:#0f172a;margin:0;">${title}</h4>
          <button id="modal-close-btn" style="width:32px;height:32px;display:flex;align-items:center;justify-content:center;border:none;background:none;color:#94a3b8;cursor:pointer;font-size:20px;border-radius:8px;transition:all 150ms;">&times;</button>
        </div>
      `;
    }

    html += `<div style="padding:24px;overflow-y:auto;flex:1;">${content || ''}</div>`;

    if (footer) {
      html += `<div style="padding:16px 24px;border-top:1px solid #e2e8f0;display:flex;justify-content:flex-end;gap:8px;">${footer}</div>`;
    }

    modal.innerHTML = html;
    backdrop.appendChild(modal);
    document.body.appendChild(backdrop);
    document.body.style.overflow = 'hidden';

    // Close handlers
    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        Modal.close();
        if (onClose) onClose();
      });
    }

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        Modal.close();
        if (onClose) onClose();
      }
    });

    document.addEventListener('keydown', function escHandler(e) {
      if (e.key === 'Escape') {
        Modal.close();
        if (onClose) onClose();
        document.removeEventListener('keydown', escHandler);
      }
    });

    return modal;
  }

  static close() {
    const backdrop = document.getElementById('modal-backdrop');
    if (backdrop) {
      backdrop.classList.remove('modal-backdrop-enter');
      backdrop.classList.add('modal-backdrop-exit');
      const modal = backdrop.firstElementChild;
      if (modal) {
        modal.classList.remove('modal-enter');
        modal.classList.add('modal-exit');
      }
      setTimeout(() => {
        backdrop.remove();
        document.body.style.overflow = '';
      }, 200);
    }
  }

  static confirm({ title, message, confirmText = 'Confirm', cancelText = 'Cancel', type = 'primary' } = {}) {
    return new Promise((resolve) => {
      const btnClass = type === 'danger' ? 'btn-danger' : 'btn-primary';
      Modal.show({
        title: title || 'Confirm Action',
        content: `<p style="color:#475569;line-height:1.6;">${message}</p>`,
        footer: `
          <button class="btn btn-ghost" onclick="Modal.close(); window.__modalResolve(false);">${cancelText}</button>
          <button class="btn ${btnClass}" onclick="Modal.close(); window.__modalResolve(true);">${confirmText}</button>
        `
      });
      window.__modalResolve = resolve;
    });
  }
}
