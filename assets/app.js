/* ============================================================================
   HPG PHYSICS HUB — SHARED CHROME & API HELPERS (assets/app.js)
   Renders navbar, mobile drawer, footer, normalized active underline,
   Google Apps Script API client, Drive/YouTube helpers, and UI modals.
   ============================================================================ */

(function () {
  const CFG = window.SITE_CONFIG || {};
  const CACHE_PREFIX = 'hpg_hub_cache_v1_';
  const CACHE_TTL_MS = 3 * 60 * 1000; // 3 minutes client session cache

  /* ---------------- Route Normalization (Cloudflare Pretty URL safe) ---------------- */
  function getActivePageId() {
    const bodyPage = document.body.getAttribute('data-page');
    if (bodyPage) return bodyPage;
    let path = window.location.pathname.replace(/\/+$/, '');
    let seg = path.split('/').pop() || 'index';
    seg = seg.replace(/\.html$/i, '');
    return seg === '' ? 'index' : seg.toLowerCase();
  }

  /* ---------------- Shared Header & Footer Injection ---------------- */
  function renderChrome() {
    const layout = document.body.getAttribute('data-layout') || 'full'; // 'full' | 'minimal'
    const activeId = getActivePageId();

    const headerSlot = document.getElementById('site-header');
    if (headerSlot) {
      if (layout === 'minimal') {
        headerSlot.innerHTML = `
          <header class="site-header">
            <div class="container header-inner">
              <a class="brand" href="index.html">
                <img class="brand-logo" src="assets/icon.png" alt="${esc(CFG.siteName || 'HPG Physics Hub')}">
                <span class="brand-text">
                  <span class="brand-title">${esc(CFG.siteName || 'HPG Physics Hub')}</span>
                  <span class="brand-subtitle">${esc(CFG.subtitle || '')}</span>
                </span>
              </a>
              <a class="btn btn-outline btn-sm" href="index.html">← Back to Portal</a>
            </div>
          </header>`;
      } else {
        const navLinks = (CFG.navItems || []).map(item => {
          const isActive = item.id === activeId ? ' class="active" aria-current="page"' : '';
          return `<a href="${esc(item.href)}"${isActive}>${esc(item.label)}</a>`;
        }).join('');

        headerSlot.innerHTML = `
          <header class="site-header">
            <div class="container header-inner">
              <a class="brand" href="index.html">
                <span class="brand-mark">${esc(CFG.shortMark || 'HPG')}</span>
                <span class="brand-text">
                  <span class="brand-title">${esc(CFG.siteName || 'HPG Physics Hub')}</span>
                  <span class="brand-subtitle">${esc(CFG.subtitle || '')}</span>
                </span>
              </a>
              <button class="nav-toggle" type="button" aria-label="Toggle menu" aria-expanded="false" id="nav-toggle-btn">☰</button>
              <nav class="site-nav" id="site-nav" aria-label="Main navigation">${navLinks}</nav>
            </div>
          </header>`;

        const toggleBtn = document.getElementById('nav-toggle-btn');
        const navEl = document.getElementById('site-nav');
        if (toggleBtn && navEl) {
          toggleBtn.addEventListener('click', () => {
            const isOpen = navEl.classList.toggle('open');
            toggleBtn.setAttribute('aria-expanded', String(isOpen));
            toggleBtn.textContent = isOpen ? '✕' : '☰';
          });
        }
      }
    }

    const footerSlot = document.getElementById('site-footer');
    if (footerSlot) {
      const f = CFG.faculty || {};
      const year = new Date().getFullYear();
      footerSlot.innerHTML = `
        <footer class="site-footer">
          <div class="container footer-inner">
            <div>
              <strong>${esc(CFG.siteName || 'HPG Physics Hub')}</strong> · ${esc(f.name || '')}, ${esc(f.designation || '')}, ${esc(f.department || '')}
              <div style="font-size:0.8rem;margin-top:2px;">${esc(f.institution || '')} (${esc(f.affiliation || '')})</div>
            </div>
            <div>© ${year} · Academic Session ${esc(CFG.academicSession || '')} · <a href="admin.html" style="color:var(--text-muted);">Admin</a></div>
          </div>
        </footer>`;
    }

    // Ensure shared toast element exists
    if (!document.getElementById('app-toast')) {
      const t = document.createElement('div');
      t.id = 'app-toast';
      t.className = 'toast';
      t.setAttribute('role', 'status');
      document.body.appendChild(t);
    }

    // Ensure shared PDF/file preview modal exists
    if (!document.getElementById('preview-modal')) {
      const m = document.createElement('div');
      m.id = 'preview-modal';
      m.className = 'modal-overlay';
      m.innerHTML = `
        <div class="modal-card modal-lg">
          <div class="modal-header">
            <h3 id="preview-modal-title">Document Preview</h3>
            <button class="btn btn-ghost btn-sm" type="button" id="preview-modal-close">Close</button>
          </div>
          <div id="preview-modal-body" style="min-height:65vh;"></div>
          <div class="modal-actions">
            <a id="preview-modal-open" class="btn btn-primary btn-sm" href="#" target="_blank" rel="noopener">Open in New Tab</a>
          </div>
        </div>`;
      document.body.appendChild(m);
      document.getElementById('preview-modal-close').addEventListener('click', closePreviewModal);
      m.addEventListener('click', (e) => { if (e.target === m) closePreviewModal(); });
    }
  }

  /* ---------------- API Helpers ---------------- */
  async function apiGet(action, params, opts) {
    const options = opts || {};
    const url = new URL(CFG.API_URL);
    url.searchParams.set('action', action);
    if (params) {
      Object.keys(params).forEach(k => {
        if (params[k] !== undefined && params[k] !== null && params[k] !== '') {
          url.searchParams.set(k, params[k]);
        }
      });
    }

    const cacheKey = CACHE_PREFIX + url.search;
    if (!options.bypassCache) {
      try {
        const raw = sessionStorage.getItem(cacheKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Date.now() - parsed.ts < CACHE_TTL_MS) return parsed.data;
        }
      } catch (e) {}
    }

    const res = await fetch(url.toString(), { method: 'GET', redirect: 'follow' });
    if (!res.ok) throw new Error('Network error (' + res.status + ')');
    const data = await res.json();
    if (data && data.ok) {
      try { sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), data })); } catch (e) {}
    }
    return data;
  }

  async function apiPost(action, payload) {
    const body = Object.assign({ action }, payload || {});
    // text/plain avoids CORS preflight issues with Google Apps Script
    const res = await fetch(CFG.API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body),
      redirect: 'follow'
    });
    if (!res.ok) throw new Error('Network error (' + res.status + ')');
    return await res.json();
  }

  function clearApiCache() {
    try {
      Object.keys(sessionStorage).forEach(k => {
        if (k.startsWith(CACHE_PREFIX)) sessionStorage.removeItem(k);
      });
    } catch (e) {}
  }

  /* ---------------- Drive & YouTube Helpers ---------------- */
  function extractDriveId(url) {
    const s = String(url || '');
    const m = s.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || s.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    return m ? m[1] : '';
  }

  function drivePreviewUrl(url) {
    const id = extractDriveId(url);
    return id ? `https://drive.google.com/file/d/${id}/preview` : url;
  }

  function driveDownloadUrl(url) {
    const id = extractDriveId(url);
    return id ? `https://drive.google.com/uc?export=download&id=${id}` : url;
  }

  function extractYouTubeId(url) {
    const s = String(url || '').trim();
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
      /^([a-zA-Z0-9_-]{11})$/
    ];
    for (let i = 0; i < patterns.length; i++) {
      const m = s.match(patterns[i]);
      if (m) return m[1];
    }
    return '';
  }

  function renderYouTubeFacade(url, title) {
    const vid = extractYouTubeId(url);
    if (!vid) {
      return `<a href="${esc(url)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Open Video Link ↗</a>`;
    }
    const thumb = `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`;
    return `
      <div class="yt-facade" data-yt-id="${esc(vid)}" role="button" tabindex="0" aria-label="Play ${esc(title || 'Video')}">
        <img src="${thumb}" alt="${esc(title || 'Video lecture thumbnail')}" loading="lazy">
        <span class="yt-play-btn" aria-hidden="true"></span>
      </div>`;
  }

  function bindYouTubeFacades(root) {
    (root || document).querySelectorAll('.yt-facade[data-yt-id]').forEach(el => {
      if (el.dataset.bound) return;
      el.dataset.bound = '1';
      const activate = () => {
        const vid = el.dataset.ytId;
        el.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(vid)}?autoplay=1" title="YouTube video lecture" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      };
      el.addEventListener('click', activate);
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });
    });
  }

  /* ---------------- Shared Preview Modal & Toast ---------------- */
  function openPreviewModal(title, url) {
    const modal = document.getElementById('preview-modal');
    if (!modal) { window.open(url, '_blank', 'noopener'); return; }
    document.getElementById('preview-modal-title').textContent = title || 'Document Preview';
    document.getElementById('preview-modal-open').href = url;
    const pUrl = drivePreviewUrl(url);
    document.getElementById('preview-modal-body').innerHTML =
      `<iframe src="${esc(pUrl)}" style="width:100%;height:65vh;border:1px solid var(--border);border-radius:8px;" allow="autoplay"></iframe>`;
    modal.classList.add('open');
  }

  function closePreviewModal() {
    const modal = document.getElementById('preview-modal');
    if (!modal) return;
    modal.classList.remove('open');
    document.getElementById('preview-modal-body').innerHTML = '';
  }

  let toastTimer = null;
  function showToast(message, type) {
    const el = document.getElementById('app-toast');
    if (!el) return;
    el.textContent = message;
    el.className = 'toast show' + (type ? ' toast-' + type : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  /* ---------------- Utilities ---------------- */
  function esc(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function readFileAsBase64(file) {
    return new Promise((resolve, reject) => {
      const maxMB = CFG.maxUploadMB || 15;
      if (file.size > maxMB * 1024 * 1024) {
        reject(new Error(`File is ${(file.size / 1048576).toFixed(1)} MB. Direct upload limit is ${maxMB} MB.`));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result || '');
        resolve({
          fileBase64: result.includes(',') ? result.split(',')[1] : result,
          fileName: file.name,
          mimeType: file.type || 'application/octet-stream',
          sizeMb: (file.size / 1048576).toFixed(2)
        });
      };
      reader.onerror = () => reject(new Error('Could not read the selected file.'));
      reader.readAsDataURL(file);
    });
  }

  function populateSelect(selectEl, items, placeholder, selectedVal) {
    if (!selectEl) return;
    const head = placeholder !== undefined ? `<option value="">${esc(placeholder)}</option>` : '';
    selectEl.innerHTML = head + items.map(v => {
      const val = typeof v === 'object' ? v.value : v;
      const lbl = typeof v === 'object' ? v.label : v;
      return `<option value="${esc(val)}">${esc(lbl)}</option>`;
    }).join('');
    if (selectedVal !== undefined && selectedVal !== null) selectEl.value = selectedVal;
  }

  function formatDateDisplay(isoStr) {
    if (!isoStr) return '';
    const d = new Date(isoStr);
    if (isNaN(d.getTime())) return String(isoStr);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  /* ---------------- Cleanup Any Legacy Service Worker ---------------- */
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(regs => {
      regs.forEach(reg => reg.unregister());
    }).catch(() => {});
  }

  window.HPG = {
    CFG,
    esc,
    apiGet,
    apiPost,
    clearApiCache,
    extractDriveId,
    drivePreviewUrl,
    driveDownloadUrl,
    extractYouTubeId,
    renderYouTubeFacade,
    bindYouTubeFacades,
    openPreviewModal,
    closePreviewModal,
    showToast,
    readFileAsBase64,
    populateSelect,
    formatDateDisplay
  };

  document.addEventListener('DOMContentLoaded', renderChrome);
})();
