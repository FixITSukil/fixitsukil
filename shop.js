/* ============================================================
   Fix It Sukil — Shop & Cart Logic
   ============================================================ */

const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbw9ypaMqWv3uGieEZiLuQ86FT5I35PP88XfgJP_69GUXuzYHMIRynYUsLYqzwvACoij/exec";
const CART_KEY    = "fis_cart";
const WA_NUMBER   = "60125777436";

/* ── PRODUCT CATALOGUE ─────────────────────────────────────── */
const PRODUCTS = [
  /* ── Accessories ── */
  { id:"acc-01", cat:"accessories", emoji:"🎒", badge:"hot",  name:"Laptop Bag 15.6″ Water-Resistant",      desc:"Durable, water-resistant laptop bag fits up to 15.6-inch laptops. Multiple compartments for accessories.", price:75 },
  { id:"acc-02", cat:"accessories", emoji:"❄️", badge:null,  name:"Laptop Cooling Pad (4 Fans)",            desc:"Keeps your laptop cool during heavy use. Adjustable height, USB-powered, fits up to 17-inch laptops.", price:55 },
  { id:"acc-03", cat:"accessories", emoji:"🔌", badge:null,  name:"USB-C Hub 7-in-1",                       desc:"HDMI 4K, 3× USB-A 3.0, SD/MicroSD card reader, USB-C PD charging port. Plug-and-play.", price:79 },
  { id:"acc-04", cat:"accessories", emoji:"🖥️", badge:null, name:"Adjustable Laptop Stand (Aluminium)",    desc:"Ergonomic aluminium stand, foldable and portable. Fits 10–17 inch laptops.", price:65 },
  { id:"acc-05", cat:"accessories", emoji:"🖱️", badge:null, name:"Wireless Mouse 2.4GHz",                  desc:"Silent click, 1600 DPI, USB nano-receiver. Compatible with Windows, Mac and Linux.", price:45 },
  { id:"acc-06", cat:"accessories", emoji:"⌨️", badge:"new", name:"USB Mechanical Keyboard TKL",            desc:"Tenkeyless layout with blue switches. RGB backlit. USB-A plug-and-play.", price:149 },
  { id:"acc-07", cat:"accessories", emoji:"💾", badge:null,  name:"USB 3.0 Flash Drive 64 GB",              desc:"High-speed USB 3.0 flash drive. Compact design with keychain loop.", price:35 },
  { id:"acc-08", cat:"accessories", emoji:"📷", badge:null,  name:"Full HD Webcam 1080p",                   desc:"Built-in microphone, auto light-correction, plug-and-play. Great for video calls.", price:109 },
  { id:"acc-09", cat:"accessories", emoji:"🎧", badge:null,  name:"On-Ear Headset with Mic",               desc:"Stereo sound, fold-flat design, 3.5 mm jack + USB adapter included.", price:85 },
  { id:"acc-10", cat:"accessories", emoji:"🔶", badge:null,  name:"HDMI Cable 2 m (4K@60Hz)",              desc:"Supports 4K@60Hz, 18 Gbps bandwidth. Gold-plated connectors. Braided cable.", price:22 },

  /* ── RAM & Storage ── */
  { id:"upg-01", cat:"upgrades", emoji:"🟩", badge:"hot",  name:"RAM DDR4 8 GB 3200MHz",            desc:"Single-stick 8 GB DDR4 SO-DIMM for laptops. 3200MHz, CL22. Brand may vary.", price:89 },
  { id:"upg-02", cat:"upgrades", emoji:"🟩", badge:null,   name:"RAM DDR4 16 GB 3200MHz",           desc:"Single-stick 16 GB DDR4 SO-DIMM for laptops. 3200MHz. Ideal for multitasking.", price:159 },
  { id:"upg-03", cat:"upgrades", emoji:"🟩", badge:null,   name:"RAM DDR4 32 GB 3200MHz",           desc:"Single-stick 32 GB DDR4 SO-DIMM for laptops. 3200MHz. High-performance workloads.", price:299 },
  { id:"upg-04", cat:"upgrades", emoji:"🟦", badge:"new",  name:"RAM DDR5 16 GB 5600MHz",           desc:"Next-gen 16 GB DDR5 SO-DIMM for newer laptops. 5600MHz. Massive bandwidth boost.", price:219 },
  { id:"upg-05", cat:"upgrades", emoji:"💿", badge:null,   name:"SSD 256 GB SATA 2.5″",             desc:"SATA III, up to 560 MB/s read. 2.5-inch form factor. Drop-in replacement.", price:88 },
  { id:"upg-06", cat:"upgrades", emoji:"💿", badge:"hot",  name:"SSD 512 GB SATA 2.5″",             desc:"SATA III, up to 560 MB/s read. 2.5-inch form factor. Ideal for OS + apps.", price:125 },
  { id:"upg-07", cat:"upgrades", emoji:"💿", badge:null,   name:"SSD 1 TB SATA 2.5″",               desc:"SATA III, up to 560 MB/s read. 1 TB capacity for large media libraries.", price:199 },
  { id:"upg-08", cat:"upgrades", emoji:"⚡", badge:"hot",  name:"NVMe SSD 512 GB M.2 PCIe",         desc:"PCIe Gen3, up to 3500 MB/s read. M.2 2280. Dramatically faster than SATA.", price:149 },
  { id:"upg-09", cat:"upgrades", emoji:"⚡", badge:null,   name:"NVMe SSD 1 TB M.2 PCIe",           desc:"PCIe Gen3, up to 3500 MB/s read. M.2 2280. Best value for speed + space.", price:249 },
  { id:"upg-10", cat:"upgrades", emoji:"⚡", badge:"new",  name:"NVMe SSD 2 TB M.2 PCIe Gen4",      desc:"PCIe Gen4, up to 7000 MB/s read. M.2 2280. For high-end laptops and desktops.", price:449 },

  /* ── Power & Charging ── */
  { id:"pwr-01", cat:"power", emoji:"🔌", badge:null,  name:"Universal Laptop Charger 65W",    desc:"Multi-tip universal charger compatible with most laptop brands. Auto voltage detection.", price:99 },
  { id:"pwr-02", cat:"power", emoji:"🔌", badge:null,  name:"Universal Laptop Charger 90W",    desc:"High-power multi-tip universal charger for gaming and workstation laptops.", price:129 },
  { id:"pwr-03", cat:"power", emoji:"🔋", badge:"hot", name:"USB-C GaN Charger 65W (2-port)",  desc:"GaN technology, 65W USB-C PD + USB-A 18W QC. Fast charge your laptop and phone simultaneously.", price:119 },
  { id:"pwr-04", cat:"power", emoji:"🔋", badge:null,  name:"Power Bank 20000 mAh (USB-C PD)", desc:"20000 mAh, 65W USB-C PD output, also charges phones and tablets. Airline safe.", price:145 },
  { id:"pwr-05", cat:"power", emoji:"🔌", badge:null,  name:"USB-C to USB-C Cable 2 m (100W)", desc:"100W charging, 40 Gbps data transfer. Braided nylon, USB 4.0 certified.", price:35 },

  /* ── Software ── */
  { id:"sw-01", cat:"software", emoji:"🪟", badge:"hot",  name:"Windows 11 Home (Digital Key)", desc:"Genuine Microsoft Windows 11 Home digital licence. Delivered by email. Lifetime activation.", price:299 },
  { id:"sw-02", cat:"software", emoji:"🪟", badge:null,   name:"Windows 11 Pro (Digital Key)",  desc:"Genuine Microsoft Windows 11 Pro digital licence. BitLocker, Remote Desktop, domain join.", price:599 },
  { id:"sw-03", cat:"software", emoji:"🛡️", badge:null,  name:"Kaspersky Standard 1 Yr / 1 PC", desc:"Award-winning antivirus, malware & ransomware protection. Licence key delivered by email.", price:79 },
  { id:"sw-04", cat:"software", emoji:"🛡️", badge:"hot", name:"Kaspersky Plus 1 Yr / 3 PC",    desc:"Antivirus + VPN + Password Manager for up to 3 devices. Best value family plan.", price:139 },
  { id:"sw-05", cat:"software", emoji:"🛡️", badge:null,  name:"ESET NOD32 Antivirus 1 Yr / 1 PC", desc:"Lightweight, fast antivirus. Low resource usage, perfect for older machines.", price:79 },
  { id:"sw-06", cat:"software", emoji:"🛡️", badge:null,  name:"Bitdefender Total Security 1 Yr / 5 PC", desc:"Total Security suite: antivirus, VPN, parental controls for up to 5 devices.", price:129 },
  { id:"sw-07", cat:"software", emoji:"📦", badge:null,  name:"Microsoft 365 Personal 1 Yr",   desc:"Word, Excel, PowerPoint, Outlook + 1 TB OneDrive cloud storage. 1 user.", price:249 },
  { id:"sw-08", cat:"software", emoji:"📦", badge:"new", name:"Microsoft 365 Family 1 Yr",     desc:"All Microsoft 365 apps + 6 TB OneDrive for up to 6 users. Best family value.", price:399 },

  /* ── Cleaning & Tools ── */
  { id:"cln-01", cat:"cleaning", emoji:"🧊", badge:"hot", name:"Arctic MX-4 Thermal Paste (4g)", desc:"High-performance thermal compound. Excellent conductivity, easy application, non-conductive.", price:28 },
  { id:"cln-02", cat:"cleaning", emoji:"🧊", badge:null,  name:"Noctua NT-H1 Thermal Paste (3.5g)", desc:"Premium thermal paste with excellent long-term stability. Trusted by enthusiasts worldwide.", price:35 },
  { id:"cln-03", cat:"cleaning", emoji:"💨", badge:null,  name:"Compressed Air Duster 400 ml",   desc:"Powerful blast of air to clean keyboards, PC internals, and vents. Moisture-free formula.", price:22 },
  { id:"cln-04", cat:"cleaning", emoji:"🧴", badge:null,  name:"Laptop Cleaning Kit (5-in-1)",   desc:"Screen cleaning spray, microfibre cloth, keyboard brush, blower, and cotton swabs.", price:32 },
  { id:"cln-05", cat:"cleaning", emoji:"🔩", badge:null,  name:"Precision Screwdriver Set 24-pc", desc:"Magnetic tips, screwdrivers for laptop repair: Phillips, Torx, Pentalobe and more.", price:49 },
  { id:"cln-06", cat:"cleaning", emoji:"🟡", badge:null,  name:"Anti-Static Wristband",          desc:"Prevents electrostatic discharge when handling sensitive PC components.", price:12 },
  { id:"cln-07", cat:"cleaning", emoji:"🖥️", badge:null, name:"Screen Cleaning Cloth (Pack 3)", desc:"Microfibre lint-free cloths for screens, glasses and camera lenses. 30×30 cm.", price:18 },
];

/* ── CART STATE ──────────────────────────────────────────── */
let cart = [];

function loadCart() {
  try { cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch(e) { cart = []; }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateBadge();
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) { existing.qty += 1; }
  else { cart.push({ id: product.id, name: product.name, price: product.price, emoji: product.emoji, qty: 1 }); }
  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  renderCart();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  renderCart();
}

function getTotal() {
  return cart.reduce((s, i) => s + i.price * i.qty, 0);
}

function getTotalQty() {
  return cart.reduce((s, i) => s + i.qty, 0);
}

function updateBadge() {
  const count = getTotalQty();
  document.querySelectorAll('.cart-badge').forEach(b => {
    if (count > 0) { b.textContent = count; b.classList.remove('hidden'); }
    else           { b.classList.add('hidden'); }
  });
}

/* ── RENDER CART ──────────────────────────────────────────── */
function renderCart() {
  const itemsEl  = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  const totalEl  = document.getElementById('cartTotal');
  if (!itemsEl) return;

  if (cart.length === 0) {
    footerEl.style.display = 'none';
    itemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p>Your cart is empty.<br>Add some items to get started!</p>
        <a href="#" class="cta-button" onclick="closeCart();return false;" style="display:inline-block;margin-top:10px;">Continue Shopping</a>
      </div>`;
    return;
  }

  footerEl.style.display = '';
  totalEl.textContent = `RM ${getTotal().toFixed(2)}`;

  const itemsHTML = cart.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <div class="cart-item-icon">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">RM ${(item.price * item.qty).toFixed(2)}</div>
        <div class="cart-qty-row">
          <button class="qty-btn" onclick="changeQty('${item.id}',-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.id}',1)">+</button>
        </div>
      </div>
      <button class="remove-item-btn" onclick="removeFromCart('${item.id}')" aria-label="Remove">✕</button>
    </div>
  `).join('');

  itemsEl.innerHTML = itemsHTML;

  // Update WhatsApp quick-order link
  const waLink = document.getElementById('cartWaLink');
  if (waLink) {
    const lines = cart.map(i => `• ${i.name} x${i.qty} (RM ${(i.price*i.qty).toFixed(2)})`).join('%0A');
    const msg = `Hello Fix It Sukil!%0A%0AI'd like to order:%0A${lines}%0A%0ATotal: RM ${getTotal().toFixed(2)}%0A%0APlease advise on delivery.`;
    waLink.href = `https://wa.me/${WA_NUMBER}?text=${msg}`;
  }
}

/* ── CART SIDEBAR OPEN/CLOSE ──────────────────────────────── */
function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* ── CHECKOUT MODAL ──────────────────────────────────────── */
function openCheckout() {
  closeCart();
  const modal = document.getElementById('checkoutModal');
  // Build order summary
  const summaryEl = document.getElementById('modalSummaryLines');
  summaryEl.innerHTML = cart.map(i =>
    `<div class="summary-line"><span>${i.name} ×${i.qty}</span><span>RM ${(i.price*i.qty).toFixed(2)}</span></div>`
  ).join('');
  document.getElementById('modalTotal').textContent = `RM ${getTotal().toFixed(2)}`;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCheckout() {
  document.getElementById('checkoutModal').classList.remove('open');
  document.body.style.overflow = '';
}

/* ── RENDER PRODUCTS ─────────────────────────────────────── */
let currentCat = 'all';
let searchQuery = '';

function renderProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  const filtered = PRODUCTS.filter(p => {
    const matchCat = currentCat === 'all' || p.cat === currentCat;
    const q = searchQuery.toLowerCase();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const countEl = document.getElementById('resultCount');
  if (countEl) {
    countEl.textContent = filtered.length === PRODUCTS.length
      ? `Showing all ${filtered.length} products`
      : `${filtered.length} product${filtered.length !== 1 ? 's' : ''} found`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="no-products">😕 No products match your search. <a href="#" onclick="clearSearch();return false;" style="color:var(--fis-red);font-weight:600;">Clear search</a></div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <article class="product-card" data-id="${p.id}">
      <div class="product-img">
        ${p.badge ? `<span class="product-badge ${p.badge}">${p.badge === 'hot' ? '🔥 Hot' : p.badge === 'new' ? '✨ New' : '💸 Sale'}</span>` : ''}
        ${p.emoji}
      </div>
      <div class="product-body">
        <div class="product-cat">${catLabel(p.cat)}</div>
        <h2 class="product-name">${p.name}</h2>
        <p class="product-desc">${p.desc}</p>
        <div class="product-footer">
          <div class="product-price"><span class="cur">RM</span>${p.price.toFixed(2)}</div>
          <button class="add-btn" onclick="handleAddToCart('${p.id}', this)" aria-label="Add ${p.name} to cart">
            + Add
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

function catLabel(cat) {
  return { accessories:'Accessories', upgrades:'RAM & Storage', power:'Power & Charging', software:'Software', cleaning:'Cleaning & Tools' }[cat] || cat;
}

function clearSearch() {
  document.getElementById('shopSearch').value = '';
  searchQuery = '';
  renderProducts();
}

function handleAddToCart(productId, btn) {
  addToCart(productId);
  btn.textContent = '✓ Added!';
  btn.classList.add('added');
  setTimeout(() => { btn.textContent = '+ Add'; btn.classList.remove('added'); }, 1400);
}

/* ── CHECKOUT FORM SUBMISSION ────────────────────────────── */
function handleCheckoutSubmit(e) {
  e.preventDefault();
  if (cart.length === 0) return;

  const form      = e.target;
  const submitBtn = document.getElementById('placeOrderBtn');
  const respEl    = document.getElementById('checkout-response');
  const hpVal     = form.querySelector('[name="_hp"]')?.value || '';

  const name    = form.querySelector('[name="name"]').value.trim();
  const phone   = form.querySelector('[name="phone"]').value.trim();
  const email   = form.querySelector('[name="email"]').value.trim();
  const address = form.querySelector('[name="address"]').value.trim();
  const notes   = form.querySelector('[name="notes"]').value.trim();

  const phonePattern = /^[0-9]{8,15}$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !phone || !email || !address) {
    respEl.style.color = 'red';
    respEl.textContent = '❌ Please fill in all required fields.';
    return;
  }
  if (!phonePattern.test(phone.replace(/[\s\-+]/g,''))) {
    respEl.style.color = 'red';
    respEl.textContent = '❌ Please enter a valid phone number (8–15 digits).';
    return;
  }
  if (!emailPattern.test(email)) {
    respEl.style.color = 'red';
    respEl.textContent = '❌ Please enter a valid email address.';
    return;
  }

  // Format order message
  const orderLines = cart.map(i => `• ${i.name} x${i.qty} — RM ${(i.price*i.qty).toFixed(2)}`).join('\n');
  const orderMessage = `SHOP ORDER\n\n${orderLines}\n\nTotal: RM ${getTotal().toFixed(2)}\n\nDelivery Address: ${address}${notes ? '\nNotes: ' + notes : ''}`;

  submitBtn.disabled = true;
  submitBtn.textContent = 'Placing order…';
  respEl.style.color = '#555';
  respEl.textContent = '⏳ Submitting your order…';

  const fd = new FormData();
  fd.append('name',    name);
  fd.append('phone',   phone);
  fd.append('email',   email);
  fd.append('device',  '');
  fd.append('message', orderMessage);
  fd.append('remark',  'Shop Order');
  fd.append('_hp',     hpVal);
  fd.append('_ts',     Date.now().toString());

  fetch(WEB_APP_URL, { method:'POST', mode:'no-cors', body: fd })
    .then(() => {
      respEl.style.color = '#28A745';
      respEl.textContent = '✅ Order placed! We\'ll confirm via WhatsApp or email shortly.';
      cart = [];
      saveCart();
      renderCart();
      form.reset();
      submitBtn.textContent = 'Order Placed!';
      setTimeout(() => { closeCheckout(); submitBtn.disabled = false; submitBtn.textContent = 'Place Order'; respEl.textContent = ''; }, 3500);
    })
    .catch(() => {
      respEl.style.color = 'red';
      respEl.textContent = '❌ Something went wrong. Please try WhatsApp instead.';
      submitBtn.disabled = false;
      submitBtn.textContent = 'Place Order';
    });
}

/* ── INIT ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  renderProducts();
  renderCart();
  updateBadge();

  // Category tabs
  document.getElementById('catTabs')?.addEventListener('click', e => {
    const btn = e.target.closest('.cat-tab');
    if (!btn) return;
    document.querySelectorAll('.cat-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCat = btn.dataset.cat;
    renderProducts();
  });

  // Search
  document.getElementById('shopSearch')?.addEventListener('input', e => {
    searchQuery = e.target.value;
    renderProducts();
  });

  // Cart open/close
  document.getElementById('cartOpenBtn')?.addEventListener('click', openCart);
  document.getElementById('cartCloseBtn')?.addEventListener('click', closeCart);
  document.getElementById('cartOverlay')?.addEventListener('click', closeCart);

  // Checkout
  document.getElementById('checkoutBtn')?.addEventListener('click', () => { if (cart.length > 0) openCheckout(); });
  document.getElementById('checkoutForm')?.addEventListener('submit', handleCheckoutSubmit);
  document.getElementById('modalCloseBtn')?.addEventListener('click', closeCheckout);
  document.getElementById('checkoutModal')?.addEventListener('click', e => {
    if (e.target.id === 'checkoutModal') closeCheckout();
  });

  // Keyboard: close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeCart(); closeCheckout(); }
  });

  // URL hash category (e.g. shop.html#software)
  const hash = window.location.hash.slice(1);
  if (hash) {
    const tab = document.querySelector(`.cat-tab[data-cat="${hash}"]`);
    if (tab) { tab.click(); }
  }
});
