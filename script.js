// ================= NOVA — script.js =================
// Shared across index.html (shop) and login.html (sign-in page).
// Elements that only exist on index.html are guarded so this file
// doesn't throw when it runs on login.html.

// ---------- PRODUCT DATA (images live here — just edit the "image" path) ----------
const PRODUCTS = [
  // ---- Audio ----
  { id: 'p1', name: 'Aria Wireless Earbuds', category: 'Audio', price: 3499, image: 'images/audio/audio1.jpg' },
  { id: 'p2', name: 'Pulse Over-Ear Headphones', category: 'Audio', price: 6999, image: 'images/audio/audio2.jpg' },
  { id: 'p3', name: 'Frame Mini Speaker', category: 'Audio', price: 2999, image: 'images/audio/audio3.jpg' },
  { id: 'p4', name: 'Echo Soundbar', category: 'Audio', price: 8999, image: 'images/audio/audio4.jpg' },

  { id: 'p5', name: 'Orbit Smartwatch', category: 'Wearables', price: 8999, image: 'images/wearables/wearables1.jpg' },
  { id: 'p6', name: 'Flux Fitness Band', category: 'Wearables', price: 2499, image: 'images/wearables/wearables2.jpg' },
  { id: 'p7', name: 'Pulse Ring Tracker', category: 'Wearables', price: 5999, image: 'images/wearables/wearables3.jpg' },
  { id: 'p8', name: 'Nova Smart Glasses', category: 'Wearables', price: 12999, image: 'images/wearables/wearables4.jpg' },

  { id: 'p9', name: 'Skyline Mini Drone', category: 'Drones', price: 6999, image: 'images/drones/drones1.jpg' },
  { id: 'p10', name: 'Aero 4K Camera Drone', category: 'Drones', price: 24999, image: 'images/drones/drones2.jpg' },
  { id: 'p11', name: 'Falcon Racing Drone', category: 'Drones', price: 15999, image: 'images/drones/drones3.jpg' },
  { id: 'p12', name: 'Horizon Pro Drone', category: 'Drones', price: 34999, image: 'images/drones/drones4.jpg' },

  { id: 'p13', name: 'Volt Fast Charger 65W', category: 'Power', price: 1999, image: 'images/power/power1.jpg' },
  { id: 'p14', name: 'Core Power Bank 20000mAh', category: 'Power', price: 2499, image: 'images/power/power2.jpg' },
  { id: 'p15', name: 'Surge Wireless Charging Pad', category: 'Power', price: 1499, image: 'images/power/power3.jpg' },
  { id: 'p16', name: 'Watt Multi-Port Charging Station', category: 'Power', price: 3499, image: 'images/power/power4.jpg' },

  { id: 'p17', name: 'Click Mechanical Keyboard', category: 'Peripherals', price: 4999, image: 'images/peripherals/peripherals1.jpg' },
  { id: 'p18', name: 'Glide Wireless Mouse', category: 'Peripherals', price: 1799, image: 'images/peripherals/peripherals2.jpg' },
  { id: 'p19', name: 'Focus Webcam HD', category: 'Peripherals', price: 3299, image: 'images/peripherals/peripherals3.jpg' },
  { id: 'p20', name: 'Loop USB-C Hub', category: 'Peripherals', price: 2199, image: 'images/peripherals/peripherals4.jpg' },

  { id: 'p21', name: 'Halo Smart Bulb (Pack of 2)', category: 'Home', price: 1499, image: 'images/home/home1.jpg' },
  { id: 'p22', name: 'Nest Smart Plug', category: 'Home', price: 999, image: 'images/home/home2.jpg' },
  { id: 'p23', name: 'Sense Motion Sensor', category: 'Home', price: 1799, image: 'images/home/home3.jpg' },
  { id: 'p24', name: 'Guard Smart Doorbell', category: 'Home', price: 5999, image: 'images/home/home4.jpg' },

  { id: 'p25', name: 'Vault Portable SSD 1TB', category: 'Storage', price: 8999, image: 'images/storage/storage1.jpg' },
  { id: 'p26', name: 'Chip MicroSD Card 128GB', category: 'Storage', price: 1299, image: 'images/storage/storage2.jpg' },
  { id: 'p27', name: 'Drive External HDD 2TB', category: 'Storage', price: 4499, image: 'images/storage/storage3.jpg' },
  { id: 'p28', name: 'Key USB Flash Drive 64GB', category: 'Storage', price: 799, image: 'images/storage/storage4.jpg' }
];

const IMAGE_EXTENSIONS_FALLBACK = ['jpg', 'jpeg', 'webp', 'avif', 'png'];

// ---------- Storage keys (shared across pages) ----------
const USERS_KEY   = 'nova_users';      // { username: password }
const SESSION_KEY = 'nova_session';    // current logged-in username
const CART_KEY    = 'nova_cart';       // [{ id, name, price, image, qty }]

function getUsers() { return JSON.parse(localStorage.getItem(USERS_KEY) || '{}'); }
function setUsers(u) { localStorage.setItem(USERS_KEY, JSON.stringify(u)); }
function getSession() { return localStorage.getItem(SESSION_KEY); }
function setSession(username) { localStorage.setItem(SESSION_KEY, username); }
function clearSession() { localStorage.removeItem(SESSION_KEY); }

function getCart() { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); }
function formatPrice(n) { return `₹${n.toLocaleString('en-IN')}`; }

document.addEventListener('DOMContentLoaded', () => {

  // ---------- Element references (may be null depending on the page) ----------
  const authBox      = document.getElementById('authBox');
  const cartCountEl   = document.getElementById('cartCount');
  const filtersEl     = document.getElementById('filters');
  const productGrid   = document.getElementById('productGrid');

  const overlay       = document.getElementById('overlay');
  const drawer        = document.getElementById('drawer');
  const drawerItems    = document.getElementById('drawerItems');
  const cartTotalEl    = document.getElementById('cartTotal');

  const authModal     = document.getElementById('authModal');   // only present on old index.html modal (if kept)
  const loginForm     = document.getElementById('loginForm');
  const authError      = document.getElementById('authError');
  const loginUser      = document.getElementById('loginUser');
  const loginPass      = document.getElementById('loginPass');

  const isShopPage  = !!productGrid;   // true only on index.html
  const isLoginPage = !!loginUser && !isShopPage; // true only on login.html

  // ================= Login (works on login.html AND index.html-with-modal) =================
  window.doLogin = function () {
    if (!loginUser || !loginPass) return;
    const u = loginUser.value.trim();
    const p = loginPass.value;
    const users = getUsers();

    if (!u || !p) {
      if (authError) authError.textContent = 'Please enter username and password.';
      return;
    }

    if (!users[u]) {
      // Auto-create user if they don't exist (simplified demo flow)
      users[u] = p;
      setUsers(users);
    } else if (users[u] !== p) {
      if (authError) authError.textContent = 'Invalid password.';
      return;
    }

    setSession(u);
    loginUser.value = '';
    loginPass.value = '';
    if (authError) authError.textContent = '';

    if (isLoginPage) {
      // standalone login page -> go back to the shop
      window.location.href = 'index.html';
    } else if (authModal) {
      // legacy in-page modal (if it still exists on this page)
      renderAuthBox();
      window.closeAuth();
    }
  };

  if (!isShopPage) {
    // We're on login.html (or any non-shop page) — nothing else to wire up.
    return;
  }

  // ================= Everything below only runs on the shop page (index.html) =================

  let activeCategory = 'All';

  function setCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
  }
  function updateCartCount() {
    const total = getCart().reduce((sum, i) => sum + i.qty, 0);
    if (cartCountEl) cartCountEl.textContent = total;
  }

  function imageWithFallback(src, alt) {
    return `<img src="${src}" alt="${alt}" data-ext-index="0" data-base="${src.replace(/\.[^/.]+$/, '')}"
                 onerror="window.__imgFallback(this)">`;
  }
  window.__imgFallback = function (imgEl) {
    const next = Number(imgEl.dataset.extIndex) + 1;
    if (next >= IMAGE_EXTENSIONS_FALLBACK.length) { imgEl.onerror = null; return; }
    imgEl.dataset.extIndex = next;
    imgEl.src = `${imgEl.dataset.base}.${IMAGE_EXTENSIONS_FALLBACK[next]}`;
  };

  // ================= Auth box (login state in navbar) =================
  function renderAuthBox() {
    if (!authBox) return;
    const username = getSession();
    if (username) {
      const shortName = username.length > 8 ? username.substring(0, 8) + '…' : username;
      authBox.innerHTML = `
        <span style="margin-right:10px;font-weight:600;">👤 ${shortName}</span>
        <button class="btn-ghost" id="logoutBtn">Logout</button>
      `;
      document.getElementById('logoutBtn').addEventListener('click', () => {
        clearSession();
        renderAuthBox();
      });
    } else {
      authBox.innerHTML = `<button class="btn-ghost" id="loginTrigger">Login</button>`;
      document.getElementById('loginTrigger').addEventListener('click', () => {
        // Redirect to the standalone sign-in page instead of opening a modal
        window.location.href = 'login.html';
      });
    }
  }

  // Legacy modal open/close helpers — harmless no-ops if the modal was removed from index.html
  window.openAuth = function () {
    window.location.href = 'login.html';
  };
  window.closeAuth = function () {
    if (!authModal) return;
    authModal.classList.remove('active');
    authModal.style.display = 'none';
    if (!drawer.classList.contains('active')) {
      overlay.classList.remove('active');
      overlay.style.display = 'none';
    }
  };

  // ================= Cart drawer =================
  window.openCart = function () {
    renderDrawer();
    drawer.classList.add('active');
    drawer.style.right = '0';
    overlay.classList.add('active');
    overlay.style.display = 'block';
  };

  window.closeCart = function () {
    drawer.classList.remove('active');
    drawer.style.right = '';
    if (!authModal || !authModal.classList.contains('active')) {
      overlay.classList.remove('active');
      overlay.style.display = 'none';
    }
  };

  function renderDrawer() {
    const cart = getCart();
    if (cart.length === 0) {
      drawerItems.innerHTML = `<p style="opacity:0.6;">Your cart is empty.</p>`;
      cartTotalEl.textContent = formatPrice(0);
      return;
    }
    drawerItems.innerHTML = cart.map((item, idx) => `
      <div class="drawer-item" data-idx="${idx}" style="display:flex;gap:12px;align-items:center;margin-bottom:14px;">
        ${imageWithFallback(item.image, item.name)}
        <div style="flex:1;">
          <div style="font-weight:600;">${item.name}</div>
          <div style="opacity:0.7;font-size:13px;">${formatPrice(item.price)} × ${item.qty} = ${formatPrice(item.price * item.qty)}</div>
          <div style="display:flex;align-items:center;gap:10px;margin-top:6px;">
            <button class="cart-qty-decrease" style="width:24px;height:24px;">−</button>
            <span>${item.qty}</span>
            <button class="cart-qty-increase" style="width:24px;height:24px;">+</button>
            <button class="cart-remove" style="margin-left:10px;opacity:0.7;">Remove</button>
          </div>
        </div>
      </div>
    `).join('');

    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    cartTotalEl.textContent = formatPrice(total);
  }

  drawerItems.addEventListener('click', (e) => {
    const row = e.target.closest('.drawer-item');
    if (!row) return;
    const idx = Number(row.dataset.idx);
    const cart = getCart();

    if (e.target.closest('.cart-qty-increase')) {
      cart[idx].qty += 1;
    } else if (e.target.closest('.cart-qty-decrease')) {
      cart[idx].qty = Math.max(1, cart[idx].qty - 1);
    } else if (e.target.closest('.cart-remove')) {
      cart.splice(idx, 1);
    } else {
      return;
    }
    setCart(cart);
    renderDrawer();
  });

  window.checkout = function () {
    const cart = getCart();
    if (cart.length === 0) { alert('Your cart is empty.'); return; }
    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    openPaymentModal(`Cart Total (${cart.reduce((s, i) => s + i.qty, 0)} items)`, total, () => {
      setCart([]);
      renderDrawer();
      window.closeCart();
    });
  };

  // ================= Dummy payment modal (UPI / COD / QR scanner space) =================
  const paymentModal = document.createElement('div');
  paymentModal.id = 'paymentModal';
  paymentModal.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,0.65);z-index:1000;align-items:center;justify-content:center;';
  paymentModal.innerHTML = `
    <div style="background:#10162b;color:#e7eaf3;padding:26px;border-radius:14px;width:320px;max-width:90%;font-family:'Inter',sans-serif;border:1px solid rgba(255,255,255,0.1);">
      <h3 style="margin-bottom:10px;">Complete Payment</h3>
      <p id="payOrderInfo" style="margin-bottom:16px;font-size:14px;opacity:0.8;"></p>

      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;font-size:14px;">
        <label><input type="radio" name="payMethod" value="upi" checked> UPI</label>
        <label><input type="radio" name="payMethod" value="cod"> Cash on Delivery</label>
      </div>

      <div id="upiSection">
        <div id="qrScannerBox" style="border:2px dashed #4a9eff;border-radius:10px;width:180px;height:180px;margin:10px auto 16px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;">
          <img id="qrImage" src="images/qrcode.jpeg" alt="Scan to pay"
               data-ext-index="0" data-base="images/qr-code"
               style="width:100%;height:100%;object-fit:contain;"
               onerror="window.__qrFallback(this)">
        </div>
        <p style="font-size:12px;text-align:center;opacity:0.6;margin-bottom:14px;">Scan the QR with any UPI app to pay</p>
      </div>

      <div style="display:flex;gap:10px;">
        <button id="confirmPayBtn" style="flex:1;background:#4a9eff;color:#fff;border:none;padding:10px;border-radius:8px;cursor:pointer;font-weight:600;">Confirm Payment</button>
        <button id="cancelPayBtn" style="flex:1;background:rgba(255,255,255,0.1);color:#e7eaf3;border:none;padding:10px;border-radius:8px;cursor:pointer;">Cancel</button>
      </div>
    </div>
  `;
  document.body.appendChild(paymentModal);

  window.__qrFallback = function (imgEl) {
    const next = Number(imgEl.dataset.extIndex) + 1;
    if (next >= IMAGE_EXTENSIONS_FALLBACK.length) { imgEl.onerror = null; return; }
    imgEl.dataset.extIndex = next;
    imgEl.src = `${imgEl.dataset.base}.${IMAGE_EXTENSIONS_FALLBACK[next]}`;
  };

  const payOrderInfo   = document.getElementById('payOrderInfo');
  const upiSection     = document.getElementById('upiSection');
  const confirmPayBtn  = document.getElementById('confirmPayBtn');
  const cancelPayBtn   = document.getElementById('cancelPayBtn');

  let onPaymentConfirmed = null;

  function openPaymentModal(label, total, onConfirm) {
    payOrderInfo.textContent = `${label} — Total: ${formatPrice(total)}`;
    onPaymentConfirmed = onConfirm;
    paymentModal.style.display = 'flex';
  }
  function closePaymentModal() {
    paymentModal.style.display = 'none';
    onPaymentConfirmed = null;
  }

  paymentModal.querySelectorAll('input[name="payMethod"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      upiSection.style.display = e.target.value === 'upi' ? '' : 'none';
    });
  });

  cancelPayBtn.addEventListener('click', closePaymentModal);
  paymentModal.addEventListener('click', (e) => { if (e.target === paymentModal) closePaymentModal(); });

  confirmPayBtn.addEventListener('click', () => {
    const method = paymentModal.querySelector('input[name="payMethod"]:checked').value;
    if (onPaymentConfirmed) onPaymentConfirmed();
    closePaymentModal();
    alert(`Payment successful via ${method.toUpperCase()}! Your order has been placed.`);
  });

  // ================= Product grid + filters =================
  function addToCart(product, qty) {
    const cart = getCart();
    const existing = cart.find(i => i.id === product.id);
    if (existing) existing.qty += qty;
    else cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty });
    setCart(cart);
  }

  function renderFilters() {
    const categories = ['All', ...new Set(PRODUCTS.map(p => p.category))];
    filtersEl.innerHTML = categories.map(cat => `
      <button class="filter-btn${cat === activeCategory ? ' active' : ''}" data-category="${cat}">${cat}</button>
    `).join('');

    filtersEl.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.category;
        renderFilters();
        renderProducts();
      });
    });
  }

  function renderProducts() {
    const list = activeCategory === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory);

    productGrid.innerHTML = list.map(p => `
      <div class="product-card" data-id="${p.id}" data-qty="1">
        ${imageWithFallback(p.image, p.name)}
        <h3>${p.name}</h3>
        <p class="price">${formatPrice(p.price)}</p>
        <div class="qty-selector" style="display:flex;align-items:center;gap:10px;margin:10px 0;">
          <button type="button" class="qty-decrease" style="width:26px;height:26px;">−</button>
          <span class="qty-value">1</span>
          <button type="button" class="qty-increase" style="width:26px;height:26px;">+</button>
        </div>
        <div class="buttons" style="display:flex;gap:8px;">
          <button class="cart-add-btn btn-ghost" style="flex:1;">Add to Cart</button>
          <button class="buy-now-btn btn-primary" style="flex:1;">Buy Now</button>
        </div>
      </div>
    `).join('');
  }

  productGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.product-card');
    if (!card) return;
    const product = PRODUCTS.find(p => p.id === card.dataset.id);
    const priceEl = card.querySelector('.price');

    if (e.target.closest('.qty-increase')) {
      card.dataset.qty = Number(card.dataset.qty) + 1;
      card.querySelector('.qty-value').textContent = card.dataset.qty;
      priceEl.textContent = formatPrice(product.price * Number(card.dataset.qty));
      return;
    }
    if (e.target.closest('.qty-decrease')) {
      card.dataset.qty = Math.max(1, Number(card.dataset.qty) - 1);
      card.querySelector('.qty-value').textContent = card.dataset.qty;
      priceEl.textContent = formatPrice(product.price * Number(card.dataset.qty));
      return;
    }
    if (e.target.closest('.cart-add-btn')) {
      addToCart(product, Number(card.dataset.qty));
      card.dataset.qty = 1;
      card.querySelector('.qty-value').textContent = '1';
      priceEl.textContent = formatPrice(product.price);
      const btn = e.target.closest('.cart-add-btn');
      const original = btn.textContent;
      btn.textContent = 'Added ✓';
      setTimeout(() => { btn.textContent = original; }, 1000);
      return;
    }
    if (e.target.closest('.buy-now-btn')) {
      const qty = Number(card.dataset.qty);
      openPaymentModal(`${product.name} × ${qty}`, product.price * qty, () => {
        card.dataset.qty = 1;
        card.querySelector('.qty-value').textContent = '1';
        priceEl.textContent = formatPrice(product.price);
      });
      return;
    }
  });

  // ================= Init =================
  renderAuthBox();
  updateCartCount();
  renderFilters();
  renderProducts();

});