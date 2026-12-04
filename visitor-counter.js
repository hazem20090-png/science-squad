(() => {
  const display = document.querySelector('#visitorCount');
  if (!display) return;

  const badge = display.closest('.visitor-counter');
  const counterKey = 'science_squad_hazem20090_term1_2026_2027_visitors_v1';
  const browserKey = 'science-squad-visitor-counted-v1';
  const cachedTotalKey = 'science-squad-last-visitor-total-v1';
  const liveSite = location.hostname === 'hazem20090-png.github.io';
  const format = new Intl.NumberFormat('en-US');
  const description = badge.title;

  function read(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function write(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }

  async function refreshTotal() {
    try {
      const counted = read(browserKey) === 'yes' ||
        document.cookie.split(';').some(cookie => cookie.trim() === `${browserKey}=yes`);
      const action = liveSite && !counted ? 'hit' : 'get';
      const response = await fetch(
        `https://countapi.mileshilliard.com/api/v1/${action}/${counterKey}`,
        { cache: 'no-store' }
      );
      if (!response.ok) throw new Error('Visitor total unavailable');
      const { value } = await response.json();
      if (!Number.isSafeInteger(value) || value < 0) throw new Error('Invalid visitor total');

      if (action === 'hit') {
        write(browserKey, 'yes');
        document.cookie = `${browserKey}=yes; Max-Age=31536000; Path=/science-squad/; SameSite=Lax; Secure`;
      }
      write(cachedTotalKey, String(value));
      display.textContent = format.format(value);
      badge.title = description;
      badge.classList.remove('offline');
    } catch {
      const cachedTotal = read(cachedTotalKey);
      display.textContent = cachedTotal !== null ? format.format(Number(cachedTotal)) : '—';
      badge.title = cachedTotal !== null ? `${description} · آخر رقم متاح` : 'تعذّر تحديث إجمالي الزوار';
      badge.classList.add('offline');
    }
  }

  function update() {
    // Serialize first visits from multiple tabs on browsers that support Web Locks.
    if (liveSite && navigator.locks) {
      return navigator.locks.request(browserKey, refreshTotal);
    }
    return refreshTotal();
  }

  update();
  window.addEventListener('pageshow', event => {
    if (event.persisted) update();
  });
})();
