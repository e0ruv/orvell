/* ============================================================
   ORVELL — storefront logic
   Currency · quick view · bag · prototype checkout
   ============================================================ */
(function () {
  'use strict';

  /* ---------- data ---------- */
  const CURRENCIES = {
    USD: { symbol: '$', rate: 1, label: 'USD' },
    EUR: { symbol: '€', rate: 0.92, label: 'EUR' },
    GBP: { symbol: '£', rate: 0.79, label: 'GBP' }
  };

  const FREE_SHIP_USD = 200;

  const PRODUCTS = [
    {
      id: 'hoodie',
      name: 'ORVELL LINK HEAVY HOODIE',
      price: 148,
      img: 'assets/web/hoodie-link.jpg',
      alt: 'ORVELL LINK HEAVY HOODIE in washed black with a small chrome link print on the left chest',
      kicker: 'Drop 01 — Outerwear',
      meta: '480 GSM · WASHED BLACK',
      sizes: ['S', 'M', 'L', 'XL'],
      badge: '',
      desc: 'A boxy, dropped-shoulder hoodie cut from 480gsm garment-dyed French terry. The interlocking link sits small on the left chest in a matte-cured chrome print that lifts with the light — quiet branding, a wide clean chest, no season, no noise.',
      specs: [
        ['Fabric', '480gsm French terry, 100% cotton'],
        ['Fit', 'Boxy, dropped shoulder — true to size'],
        ['Finish', 'Garment-dyed washed black'],
        ['Print', 'Chrome link, left chest, matte cured'],
        ['Weight', 'Approx. 1.1 kg']
      ]
    },
    {
      id: 'tee',
      name: 'ORVELL LINK OVERSIZED TEE',
      price: 68,
      img: 'assets/web/tee-link.jpg',
      alt: 'ORVELL LINK OVERSIZED TEE in faded black with a small chrome link print on the left chest',
      kicker: 'Drop 01 — Jersey',
      meta: '240 GSM · FADED BLACK',
      sizes: ['S', 'M', 'L', 'XL'],
      badge: 'NEW',
      desc: 'Heavyweight 240gsm combed cotton, garment-dyed to a faded black that keeps its depth. Oversized through the body with a dropped hem, a single small chrome link on the left chest, worn alone or under the zip-up.',
      specs: [
        ['Fabric', '240gsm combed cotton jersey'],
        ['Fit', 'Oversized, dropped hem'],
        ['Finish', 'Garment-dyed faded black'],
        ['Print', 'Chrome link, left chest, matte cured'],
        ['Weight', 'Approx. 320 g']
      ]
    },
    {
      id: 'cap',
      name: 'ORVELL CHROME EMBROIDERED CAP',
      price: 54,
      img: 'assets/web/cap-link.jpg',
      alt: 'ORVELL CHROME EMBROIDERED CAP in washed black with 3D metallic link embroidery',
      kicker: 'Drop 01 — Headwear',
      meta: '6-PANEL · 3D EMBROIDERY',
      sizes: ['OS'],
      badge: '',
      desc: 'A washed-black six-panel with the link raised in 3D metallic silver thread. Structured crown, curved brim, adjustable strap — the only piece in the drop you can wear every day.',
      specs: [
        ['Fabric', 'Washed cotton twill, 6-panel'],
        ['Fit', 'One size — strap adjusts 54–60cm'],
        ['Finish', 'Distressed washed black'],
        ['Embroidery', '3D metallic silver, front crown'],
        ['Weight', 'Approx. 95 g']
      ]
    },
    {
      id: 'zipup',
      name: 'ORVELL LINK HEAVY ZIP-UP',
      price: 165,
      img: 'assets/web/zipup-link.jpg',
      alt: 'ORVELL LINK HEAVY ZIP-UP, back view, ORVELL wordmark printed across the upper back',
      kicker: 'Drop 01 — Outerwear',
      meta: '520 GSM · WASHED BLACK',
      sizes: ['S', 'M', 'L', 'XL'],
      badge: 'LIMITED',
      desc: 'The heaviest piece in the drop: 520gsm brushed-back fleece, boxy through the body. The upper back carries one clean ORVELL wordmark in matte silver — restrained, evenly spaced, and the only thing on the garment.',
      specs: [
        ['Fabric', '520gsm brushed-back fleece, 100% cotton'],
        ['Fit', 'Boxy full-zip, dropped shoulder'],
        ['Finish', 'Garment-dyed washed black'],
        ['Print', 'ORVELL wordmark back print, matte silver'],
        ['Weight', 'Approx. 1.25 kg']
      ]
    }
  ];

  const byId = id => PRODUCTS.find(p => p.id === id);

  /* ---------- state ---------- */
  const store = {
    cur: 'USD',
    bag: [] // {id, size, qty}
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- money ---------- */
  function convert(usd) {
    return usd * CURRENCIES[store.cur].rate;
  }
  function money(usd, decimals = 2) {
    const v = convert(usd);
    const sym = CURRENCIES[store.cur].symbol;
    const body = v.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
    return sym + body;
  }
  function moneyInt(usd) { return money(usd, 0); }

  /* ---------- persistence ---------- */
  const LS_BAG = 'orvell.bag.v1';
  const LS_CUR = 'orvell.currency.v1';

  function load() {
    try {
      const b = JSON.parse(localStorage.getItem(LS_BAG) || '[]');
      if (Array.isArray(b)) {
        store.bag = b.filter(l => l && byId(l.id) && typeof l.qty === 'number')
          .map(l => ({ id: l.id, size: String(l.size || 'OS'), qty: Math.min(9, Math.max(1, l.qty)) }));
      }
    } catch (e) { store.bag = []; }
    try {
      const c = localStorage.getItem(LS_CUR);
      if (c && CURRENCIES[c]) store.cur = c;
    } catch (e) { /* ignore */ }
  }
  function saveBag() {
    try { localStorage.setItem(LS_BAG, JSON.stringify(store.bag)); } catch (e) { /* ignore */ }
  }
  function saveCur() {
    try { localStorage.setItem(LS_CUR, store.cur); } catch (e) { /* ignore */ }
  }

  /* ---------- header ---------- */
  const head = $('#siteHead');
  const onScroll = () => {
    head.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- currency ---------- */
  function applyCurrency() {
    document.documentElement.setAttribute('data-currency', store.cur);
    $$('.currency button').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.cur === store.cur));
    });
    $$('[data-money]').forEach(el => {
      const usd = Number(el.dataset.money);
      el.textContent = el.dataset.fmt === 'int' ? moneyInt(usd) : money(usd);
    });
    $$('[data-sym]').forEach(el => { el.textContent = CURRENCIES[store.cur].symbol; });
    const footCur = $('#footCur');
    const footCur2 = $('#footCur2');
    if (footCur) footCur.textContent = store.cur;
    if (footCur2) footCur2.textContent = store.cur;
    updateTotals();
    saveCur();
  }

  $$('.currency button').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.cur === store.cur) return;
      store.cur = btn.dataset.cur;
      applyCurrency();
      renderQuickPrice();
    });
  });

  /* ---------- product grid ---------- */
  const grid = $('#productGrid');

  function renderGrid() {
    grid.innerHTML = PRODUCTS.map((p, i) => `
      <article class="card reveal" style="transition-delay:${i * 70}ms">
        <button class="card-media" type="button" data-qv="${p.id}"
                aria-label="Quick view — ${p.name}">
          <img src="${p.img}" alt="${p.alt}" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async">
          ${p.badge ? `<span class="card-badge">${p.badge}</span>` : ''}
          <span class="qv-label"><span>Quick view</span><span aria-hidden="true">↗</span></span>
        </button>
        <div class="card-info">
          <div class="card-top">
            <h3 class="card-name">${p.name}</h3>
            <span class="card-price" data-money="${p.price}" data-fmt="int">${moneyInt(p.price)}</span>
          </div>
          <p class="card-meta">${p.meta}</p>
        </div>
      </article>
    `).join('');

    $$('.card-media', grid).forEach(btn => {
      btn.addEventListener('click', () => openQuickView(btn.dataset.qv));
    });
    observeReveals(grid);
  }

  /* ---------- overlays ---------- */
  let lastFocus = null;
  let openLayer = null;
  let scrollLocked = false;

  function lockScroll() {
    if (scrollLocked) return;
    document.body.classList.add('no-scroll');
    scrollLocked = true;
  }
  function unlockScroll() {
    document.body.classList.remove('no-scroll');
    scrollLocked = false;
  }

  const closers = {
    quickview: closeQuickView,
    bagDrawer: closeBag,
    notice: closeNotice,
    sizeguide: closeSizeGuide
  };

  function openLayerEl(el, focusEl) {
    lastFocus = document.activeElement;
    el.hidden = false;
    el.setAttribute('data-open', 'true');
    openLayer = el;
    lockScroll();
    const target = focusEl || el.querySelector('button, [href], input, select, textarea');
    if (target) setTimeout(() => target.focus({ preventScroll: true }), 60);
  }

  function closeLayerEl(el) {
    if (!el) return;
    el.hidden = true;
    el.removeAttribute('data-open');
    if (openLayer === el) openLayer = null;
    if (!$('#bagDrawer') || $('#bagDrawer').hidden) unlockScroll();
    if (lastFocus && typeof lastFocus.focus === 'function') {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    }
  }

  function trapFocus(e) {
    if (!openLayer || e.key !== 'Tab') return;
    const focusables = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', openLayer)
      .filter(el => !el.hasAttribute('disabled') && el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && openLayer) {
      const id = openLayer.id;
      if (closers[id]) { e.preventDefault(); closers[id](); }
    } else {
      trapFocus(e);
    }
  });

  $$('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      const layer = btn.closest('.modal, .drawer');
      if (!layer) return;
      if (closers[layer.id]) closers[layer.id]();
    });
  });

  /* ---------- quick view ---------- */
  const qv = $('#quickview');
  const qvImg = $('#qvImg');
  const qvKicker = $('#qvKicker');
  const qvName = $('#qvName');
  const qvPrice = $('#qvPrice');
  const qvDesc = $('#qvDesc');
  const qvSpec = $('#qvSpec');
  const qvSizes = $('#qvSizes');
  const qvAdd = $('#qvAdd');
  const sizeErr = $('#sizeErr');

  let qvProduct = null;
  let qvSize = null;

  function openQuickView(id) {
    const p = byId(id);
    if (!p) return;
    qvProduct = p;
    qvSize = null;
    sizeErr.hidden = true;

    qvImg.src = p.img;
    qvImg.alt = p.alt;
    qvKicker.textContent = p.kicker;
    qvName.textContent = p.name;
    qvPrice.dataset.money = String(p.price);
    qvPrice.textContent = moneyInt(p.price);
    qvDesc.textContent = p.desc;
    qvSpec.innerHTML = p.specs.map(([k, v]) =>
      `<div><span>${k}</span><span>${v}</span></div>`).join('');
    qvSizes.innerHTML = p.sizes.map(s =>
      `<button type="button" data-size="${s}" aria-pressed="false">${s}</button>`).join('');
    $$('button', qvSizes).forEach(b => {
      b.addEventListener('click', () => {
        qvSize = b.dataset.size;
        $$('button', qvSizes).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        sizeErr.hidden = true;
      });
    });
    qvAdd.disabled = false;
    qvAdd.innerHTML = 'Add to bag <span class="arrow" aria-hidden="true">↗</span>';
    openLayerEl(qv, qv.querySelector('[data-close]'));
    qv.querySelector('.modal-panel').scrollTop = 0;
  }

  function renderQuickPrice() {
    if (qvProduct) {
      qvPrice.dataset.money = String(qvProduct.price);
      qvPrice.textContent = moneyInt(qvProduct.price);
    }
  }
  function closeQuickView() { closeLayerEl(qv); }

  qvAdd.addEventListener('click', () => {
    if (!qvProduct) return;
    if (!qvSize) {
      sizeErr.hidden = false;
      $('#qvSizes').querySelector('button').focus();
      return;
    }
    addToBag(qvProduct.id, qvSize, 1);
    qvAdd.innerHTML = 'Added to bag ✓';
    qvAdd.disabled = true;
    toast(`Added — ${qvProduct.name} / ${qvSize}`);
    setTimeout(() => { closeQuickView(); openBag(); }, 420);
  });

  /* ---------- size guide ---------- */
  $('#sizeguide');
  document.addEventListener('click', e => {
    if (e.target.closest('[data-sizeguide]')) {
      e.preventDefault();
      openLayerEl($('#sizeguide'));
    }
  });
  function closeSizeGuide() { closeLayerEl($('#sizeguide')); }

  /* ---------- bag ---------- */
  const bagDrawer = $('#bagDrawer');
  const drawerScrim = $('#drawerScrim');
  const bagItemsEl = $('#bagItems');
  const bagEmpty = $('#bagEmpty');
  const bagCountEl = $('#bagCount');
  const bagTitleCount = $('#bagTitleCount');
  const bagSubtotal = $('#bagSubtotal');
  const bagShip = $('#bagShip');
  const shipLine = $('#shipLine');
  const shipFill = $('#shipFill');
  const checkoutBtn = $('#checkoutBtn');
  const bagBtn = $('#bagBtn');

  function bagCount() { return store.bag.reduce((n, l) => n + l.qty, 0); }
  function subtotalUsd() {
    return store.bag.reduce((sum, l) => {
      const p = byId(l.id);
      return sum + (p ? p.price * l.qty : 0);
    }, 0);
  }

  function addToBag(id, size, qty) {
    const line = store.bag.find(l => l.id === id && l.size === size);
    if (line) line.qty = Math.min(9, line.qty + qty);
    else store.bag.push({ id, size, qty });
    saveBag();
    renderBag();
    bagBtn.classList.remove('is-bump');
    void bagBtn.offsetWidth;
    bagBtn.classList.add('is-bump');
  }

  const bagExtra = $('#bagExtra');

  function renderBag() {
    const count = bagCount();
    bagCountEl.textContent = count;
    bagTitleCount.textContent = `(${count})`;
    bagExtra.hidden = store.bag.length === 0;

    if (!store.bag.length) {
      bagItemsEl.innerHTML = '';
      bagItemsEl.hidden = true;
      bagEmpty.hidden = false;
    } else {
      bagItemsEl.hidden = false;
      bagEmpty.hidden = true;
      bagItemsEl.innerHTML = store.bag.map((l, i) => {
        const p = byId(l.id);
        return `
          <div class="line-item" data-line="${i}">
            <img src="${p.img}" alt="${p.name}">
            <div class="li-body">
              <div class="li-top">
                <span class="li-name">${p.name}</span>
                <button class="li-remove" type="button" data-remove="${i}"
                        aria-label="Remove ${p.name}">✕</button>
              </div>
              <span class="li-meta">Size ${l.size} · Washed Black</span>
              <div class="li-foot">
                <div class="qty">
                  <button type="button" data-dec="${i}" aria-label="Decrease quantity">−</button>
                  <span>${l.qty}</span>
                  <button type="button" data-inc="${i}" aria-label="Increase quantity">+</button>
                </div>
                <span class="li-price" data-money="${p.price * l.qty}">${money(p.price * l.qty)}</span>
              </div>
            </div>
          </div>`;
      }).join('');

      $$('[data-remove]', bagItemsEl).forEach(b => b.addEventListener('click', () => {
        store.bag.splice(Number(b.dataset.remove), 1);
        saveBag(); renderBag();
      }));
      $$('[data-inc]', bagItemsEl).forEach(b => b.addEventListener('click', () => {
        const l = store.bag[Number(b.dataset.inc)];
        l.qty = Math.min(9, l.qty + 1);
        saveBag(); renderBag();
      }));
      $$('[data-dec]', bagItemsEl).forEach(b => b.addEventListener('click', () => {
        const l = store.bag[Number(b.dataset.dec)];
        l.qty -= 1;
        if (l.qty < 1) store.bag.splice(Number(b.dataset.dec), 1);
        saveBag(); renderBag();
      }));
    }
    updateTotals();
  }

  function updateTotals() {
    const sub = subtotalUsd();
    const remaining = Math.max(0, FREE_SHIP_USD - sub);
    const pct = Math.min(100, (sub / FREE_SHIP_USD) * 100);

    bagSubtotal.textContent = money(sub);
    shipFill.style.width = pct + '%';

    if (sub >= FREE_SHIP_USD) {
      shipLine.innerHTML = 'Free worldwide shipping <b>unlocked</b> ✳';
      shipFill.style.background = 'linear-gradient(90deg,#e9edf2,#ffffff,#c9ced6)';
      bagShip.textContent = 'Free';
      bagShip.style.color = '#e7e7ec';
    } else {
      shipLine.innerHTML = `Add <b>${money(remaining)}</b> for free worldwide shipping`;
      shipFill.style.background = '';
      bagShip.textContent = store.bag.length ? money(12) : 'Calculated at checkout';
      bagShip.style.color = '';
    }

    checkoutBtn.disabled = store.bag.length === 0;
    checkoutBtn.style.opacity = store.bag.length === 0 ? '.45' : '1';
    checkoutBtn.style.cursor = store.bag.length === 0 ? 'not-allowed' : 'pointer';
  }

  function openBag() {
    renderBag();
    drawerScrim.hidden = false;
    openLayerEl(bagDrawer, bagDrawer.querySelector('[data-close]'));
  }
  function closeBag() {
    closeLayerEl(bagDrawer);
    drawerScrim.hidden = true;
  }

  bagBtn.addEventListener('click', openBag);
  drawerScrim.addEventListener('click', closeBag);

  /* ---------- checkout notice ---------- */
  const notice = $('#notice');
  const noticeItems = $('#noticeItems');
  const noticeTotal = $('#noticeTotal');

  checkoutBtn.addEventListener('click', () => {
    if (!store.bag.length) return;
    noticeItems.textContent = String(bagCount());
    noticeTotal.dataset.money = String(subtotalUsd());
    noticeTotal.textContent = money(subtotalUsd());
    openLayerEl(notice);
  });
  function closeNotice() { closeLayerEl(notice); }

  /* ---------- newsletter ---------- */
  const newsForm = $('#newsForm');
  const newsMsg = $('#newsMsg');
  if (newsForm) {
    newsForm.addEventListener('submit', e => {
      e.preventDefault();
      const input = $('#newsEmail');
      const v = (input.value || '').trim();
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      newsMsg.style.color = ok ? '#cfcfd8' : '#ff8b8b';
      newsMsg.textContent = ok
        ? 'You’re on the list — Drop 02 first access confirmed. (Prototype: nothing was sent.)'
        : 'Enter a valid email address.';
      if (ok) input.value = '';
    });
  }

  /* ---------- toast ---------- */
  const toastEl = $('#toast');
  let toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  /* ---------- reveal ---------- */
  let observer = null;
  function observeReveals(root = document) {
    $$('.reveal', root).forEach(el => {
      if (el.dataset.obs) return;
      el.dataset.obs = '1';
      if (observer) observer.observe(el);
    });
  }
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          observer.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  }

  /* ---------- boot ---------- */
  load();
  renderGrid();
  applyCurrency();
  renderBag();
  observeReveals(document);

  /* smooth-scroll links get header offset */
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY -
        (head.offsetHeight + 12);
      window.scrollTo({ top, behavior: 'smooth' });
      history.replaceState(null, '', id);
    });
  });
})();
