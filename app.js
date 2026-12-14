/* =====================================================
   BAHRIA CAMPUS STORE - shared JavaScript for ALL pages.
   Each HTML page sets <body data-page="..."> and this file runs the
   matching code. Shops & items live in js/data.js.
   ===================================================== */

const getElement = id => document.getElementById(id);

const loadData = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d
  } catch (e) {
    return d
  }
};

const saveData = (k, v) => localStorage.setItem(k, JSON.stringify(v));

const formatPrice = n => 'Rs. ' + Math.round(n);

const escapeHtml = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[c]));

const PLACEHOLDER = 'images/placeholder.jpg';
/* ---------- pictures ----------
   Order tried: seller's uploaded photo -> saved local file -> placeholder */

function picChain(o, w, h) {

  const up = o.img && String(o.img).startsWith('data:') ? o.img : null;

  return [up, o.local, PLACEHOLDER].filter(Boolean);

}

function imgFail(el) {
  const c = JSON.parse(el.dataset.chain);
  const n = (+el.dataset.n || 0) + 1;
  el.dataset.n = n;
  if (n < c.length) {
    el.src = c[n];
  } else {
    el.onerror = null
  }
}

const img = (o, alt = '', cls = '', w = 480, h = 360) => {
  const c = picChain(o || {}, w, h);
  return `<img ${cls ? `class="${cls}" ` : ''}src="${escapeHtml(c[0])}" data-chain='${escapeHtml(JSON.stringify(c))}' alt="${escapeHtml(alt)}" loading="lazy" onerror="imgFail(this)">`
};

const iconImage = n => `<img src="images/icons/${n}.svg" alt="">`;

/* ---------- storage (shared by every page) ---------- */
// If data.js is edited, the saved copy is reset automatically so your changes show up.

const hash = s => {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return String(h)
};

const DATA_HASH = hash(JSON.stringify(DEFAULT_STORES));

if (loadData('bu_data_hash', null) !== DATA_HASH) {
  saveData('bu_stores3', DEFAULT_STORES);
  saveData('bu_data_hash', DATA_HASH)
}

let stores = loadData('bu_stores3', DEFAULT_STORES);

let users = loadData('bu_users', []);
let orders = loadData('bu_orders', []);

let session = loadData('bu_session', null);
let cart = loadData('bu_cart', []);

const saveAll = () => {
  saveData('bu_stores3', stores);
  saveData('bu_users', users);
  saveData('bu_orders', orders);
  saveData('bu_cart', cart)
};

const store = id => stores.find(s => s.id === id);

const priceAfterOffer = (s, p) => s.offer.on && s.offer.pct > 0 ? p * (1 - s.offer.pct / 100) : p;

const toast = m => {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = m;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2200)
};

const page = document.body.dataset.page;

/* ---------- guards: some pages need a login ---------- */

const USER_PAGES = ['shops', 'outlet', 'cart', 'orders'];

if (USER_PAGES.includes(page) && session?.role !== 'user') {
  location.replace('login.html');
}

if (page === 'seller' && session?.role !== 'seller') {
  location.replace('seller-login.html');
}

/* ---------- shared header + footer ---------- */

function renderHeader() {

  const header = getElement('siteHeader');

  if (!header) {
    return
  }
  // gives the link of the current page the "on" class

  const on = p => page === p ? ' class="on"' : '';

  let nav = '';

  let home = 'index.html';

  if (session?.role === 'user') {

    let count = 0;

    for (const line of cart) {
      count = count + line.q
    }

    home = 'shops.html';

    nav = `<span>Hi, ${escapeHtml(session.name)}</span>
      <a href="shops.html"${on('shops')}>Outlets</a>
      <a href="orders.html"${on('orders')}>My Orders</a>
      <a href="cart.html" class="cartlink">${iconImage('cart')}Cart (${count})</a>
      <a href="#" onclick="logout();return false">Logout</a>`;

  } else if (session?.role === 'seller') {

    home = 'seller.html';

    nav = `<span>Seller Mode</span>
      <a href="seller.html"${on('seller')}>Dashboard</a>
      <a href="#" onclick="logout();return false">Logout</a>`;

  } else {

    nav = `<a href="index.html">Home</a>
      <a href="role.html"${on('role')}>Get Started</a>
      <a href="login.html"${on('login')}>Student / Faculty Login</a>
      <a href="register.html"${on('register')}>Register</a>
      <a href="seller-login.html"${on('seller-login')}>Seller</a>`;

  }

  header.innerHTML = `<a class="logo" href="${home}">
<i>B</i>
<div>Bahria <span>Campus Store</span>
</div>
</a>
<nav>${nav}</nav>`;

}

function renderFooter() {

  const f = getElement('siteFooter');
  if (!f) {
    return;
  }

  f.innerHTML = `<div class="fcols">
<div>
<h5>Bahria Campus Store</h5>
<p>One place for every café, fast food and stationery outlet at Bahria University.</p>
</div>
<div>
<h5>Outlets</h5>
<ul>${stores.map(s => `<li>${escapeHtml(s.name)}</li>`).join('')}</ul>
</div>
<div>
<h5>Pages</h5>
<ul>
<li>
<a href="index.html">Home</a>
</li>
<li>
<a href="role.html">Get Started</a>
</li>
<li>
<a href="login.html">Student / Faculty Login</a>
</li>
<li>
<a href="seller-login.html">Seller Portal</a>
</li>
</ul>
</div>
</div>
<div class="copy">© Bahria University Campus Store · Student project</div>`;

}

function logout() {
  session = null;
  cart = [];
  saveData('bu_session', null);
  saveData('bu_cart', []);
  location.href = 'index.html'
}



/* ---------- AUTH pages ---------- */

const db = window.supabase?.createClient(
  'https://vlimrrpdxwpsavbuwtnq.supabase.co/rest/v1/',
  'sb_publishable_C4X6glk0qI_KAYf1Rk1BRw_XvdQK4GK'
);

const enrToEmail = enr => enr.trim().toLowerCase().replace(/\s+/g, '') + '@campusstore.app';

async function register() {
  const enr = getElement('rgEnr').value.trim();
  const name = getElement('rgName').value.trim();
  const dept = getElement('rgDept').value;
  const pass = getElement('rgPass').value;
  const m = getElement('rgMsg');
  m.style.color = '';

  if (!enr || !name || !dept || !pass) return m.textContent = 'Please fill in all fields.';
  if (pass.length < 6) return m.textContent = 'Password must be at least 6 characters.';

  const { data, error } = await db.auth.signUp({ email: enrToEmail(enr), password: pass });
  if (error) {
    return m.textContent = /already/i.test(error.message)
      ? 'This Enrollment No. / ID No. is already registered.'
      : 'Error: ' + error.message;
  }

  const { error: e2 } = await db.from('profiles').insert({ id: data.user.id, enr, name, dept });
  if (e2) return m.textContent = 'Error: ' + e2.message;

  await db.auth.signOut();
  m.style.color = 'var(--ok)';
  m.textContent = 'Registered! Taking you to login...';
  setTimeout(() => location.href = 'login.html', 900);
}

async function userLogin() {
  const enr = getElement('ulEnr').value.trim();
  const pass = getElement('ulPass').value;
  const m = getElement('ulMsg');

  const { data, error } = await db.auth.signInWithPassword({ email: enrToEmail(enr), password: pass });
  if (error) return m.textContent = 'Wrong Enrollment No. / ID No. or password.';

  const { data: u } = await db.from('profiles').select('*').eq('id', data.user.id).single();
  if (!u) return m.textContent = 'Profile not found.';

  session = { role: 'user', enr: u.enr, name: u.name, dept: u.dept };
  saveData('bu_session', session);
  location.href = 'shops.html';
}


function sellerLogin() {

  const s = stores.find(s => s.id === getElement('slShop').value);

  if (!s || s.pass !== getElement('slPass').value) {
    return getElement('slMsg').textContent = 'Invalid seller credentials.';
  }

  session = { role: 'seller', store: s.id };
  saveData('bu_session', session);
  location.href = 'seller.html';

}

/* ---------- SHOPS page ---------- */

function renderShops() {

  getElement('stores').innerHTML = stores.map(s => `<a class="ocard" href="outlet.html?id=${encodeURIComponent(s.id)}">
<div class="ohead">${img(s, s.name, '', 800, 500)}</div>
<div class="b">
<h3>${escapeHtml(s.name)}</h3>
<small style="color:var(--mute)">${escapeHtml(s.type)} · ${s.items.length} items</small>${s.offer.on && s.offer.pct ? `<br>
<span class="tag">${s.offer.pct}% off</span>` : ''}<span class="btn block" style="margin-top:12px">Visit Outlet →</span>
</div>
</a>`).join('');

}

/* ---------- OUTLET page (outlet.html?id=cafe) ---------- */

const quantityInCart = (sid, iid) => cart.find(c => c.sid === sid && c.iid === iid)?.q || 0;
// builds the card of one menu item

function itemCard(shop, item) {

  const quantity = quantityInCart(shop.id, item.id);

  const newPrice = priceAfterOffer(shop, item.price);

  let oldPrice = '';

  if (newPrice < item.price) {
    oldPrice = `<s>${formatPrice(item.price)}</s>`
  }

  let buttons = `<button class="btn block" onclick="addCart('${shop.id}',${item.id})">Add to Cart</button>`;

  if (quantity > 0) {

    buttons = `<div class="qty">
      <button class="btn light" onclick="changeQuantity('${shop.id}',${item.id},-1)">−</button>
      <b>${quantity}</b>
      <button class="btn" onclick="changeQuantity('${shop.id}',${item.id},1)">+</button>
    </div>`;

  }

  return `<div class="item">
    <div class="pic">${img(item, item.name)}</div>
    <div class="b">
      <h4>${escapeHtml(item.name)}</h4>
      <div class="price">${oldPrice}${formatPrice(newPrice)}</div>
      ${buttons}
    </div>
  </div>`;

}

function renderOutlet() {

  const address = new URLSearchParams(location.search);

  const shop = store(address.get('id'));

  if (!shop) {
    location.replace('shops.html');
    return
  }

  document.title = shop.name + ' | Bahria Campus Store';

  getElement('outHead').innerHTML = `<div class="ohero">
    <div class="big">${img(shop, shop.name, '', 800, 500)}</div>
    <div>
      <h2>${escapeHtml(shop.name)}</h2>
      <p style="opacity:.9">${escapeHtml(shop.type)} · Bahria University · ${shop.items.length} items</p>
    </div>
  </div>`;

  let banner = '';

  if (shop.offer.on && shop.offer.pct) {

    banner = `<div class="banner">${escapeHtml(shop.offer.title || 'Special Offer')} — ${shop.offer.pct}% off everything at ${escapeHtml(shop.name)}!</div>`;

  }

  getElement('offerBanner').innerHTML = banner;

  let cards = '';

  for (const item of shop.items) {
    cards = cards + itemCard(shop, item)
  }

  getElement('items').innerHTML = cards || '<p>No items available yet.</p>';

}

function addCart(sid, iid) {

  if (cart.length && cart[0].sid !== sid) {
    if (!confirm('Your cart has items from another outlet. Clear it and start a new order?')) {
      return;
    }
    cart = []
  }

  cart.push({
    sid,
    iid,
    q: 1
  });
  saveAll();
  refresh();
  toast('Added to cart');

}

function changeQuantity(sid, iid, d) {
  const c = cart.find(x => x.sid === sid && x.iid === iid);
  c.q += d;
  if (c.q <= 0) {
    cart = cart.filter(x => x !== c);
  }
  saveAll();
  refresh()
}

function refresh() {
  page === 'cart' ? renderCartPage() : renderOutlet();
  renderHeader()
}

/* ---------- CART page ---------- */

function cartTotal() {
  if (!cart.length) {
    return 0;
  }
  const s = store(cart[0].sid);
  return cart.reduce((t, c) => t + priceAfterOffer(s, s.items.find(i => i.id === c.iid).price) * c.q, 0)
}
// builds one row of the cart

function cartRow(shop, item, quantity) {

  const price = priceAfterOffer(shop, item.price);

  return `<div class="line">
    <span class="cellflex">
      ${img(item, item.name, 'thumb', 120, 120)}
      <span>${escapeHtml(item.name)}<br>
<small style="color:var(--mute)">${formatPrice(price)} each</small>
</span>
    </span>
    <span class="qty">
      <button onclick="changeQuantity('${shop.id}',${item.id},-1)">−</button>
      <span>${quantity}</span>
      <button onclick="changeQuantity('${shop.id}',${item.id},1)">+</button>
    </span>
    <b>${formatPrice(price * quantity)}</b>
  </div>`;

}

function renderCartPage() {
  // remove items that no longer exist

  cart = cart.filter(c => store(c.sid) && store(c.sid).items.some(i => i.id === c.iid));

  if (!cart.length) {

    getElement('cartBody').innerHTML = '<p style="color:var(--mute);margin-bottom:12px">Your cart is empty.</p><a class="btn" href="shops.html">Browse Outlets</a>';

    return;

  }

  const shop = store(cart[0].sid);

  let rows = '';

  let subtotal = 0;

  for (const line of cart) {

    const item = shop.items.find(i => i.id === line.iid);

    rows = rows + cartRow(shop, item, line.q);

    subtotal = subtotal + item.price * line.q;

  }

  const total = cartTotal();

  let discount = '';

  if (subtotal > total) {

    discount = `<div class="line" style="color:var(--ok)">
<span>Offer discount</span>
<span>− ${formatPrice(subtotal - total)}</span>
</div>`;

  }

  getElement('cartBody').innerHTML = `<p style="margin-bottom:8px">Ordering from <b>${escapeHtml(shop.name)}</b>
</p>
    ${rows}
    <div class="line">
<span>Subtotal</span>
<span>${formatPrice(subtotal)}</span>
</div>
    ${discount}
    <div class="total">
<span>Total</span>
<span>${formatPrice(total)}</span>
</div>
    <button class="btn gold block" onclick="checkout()">Proceed to Checkout</button>`;

}

function checkout() {

  getElement('modalHost').innerHTML = `<div class="modal">
<div class="box">
<h3 style="color:var(--blue);margin-bottom:12px">Checkout — ${formatPrice(cartTotal())}</h3>
  <label>Order Type</label>
<select id="coType" onchange="coFields()">
<option value="Delivery">Delivery on campus</option>
<option value="Pre-order">Pre-order (pick up later)</option>
<option value="Online">Online order (pick up now)</option>
</select>
  <div id="coExtra">
</div>
  <label>Payment Method</label>
<select id="coPay" onchange="coFields()">
<option>Cash on Delivery / Pickup</option>
<option>Credit / Debit Card</option>
<option>JazzCash</option>
<option>Easypaisa</option>
</select>
  <div id="coPayExtra">
</div>
  <div style="display:flex;gap:8px">
<button class="btn light" style="flex:1" onclick="getElement('modalHost').innerHTML=''">Cancel</button>
<button class="btn" style="flex:2" onclick="placeOrder()">Place Order</button>
</div>
</div>
</div>`;

  coFields();

}

function coFields() {

  const t = getElement('coType').value;
  const p = getElement('coPay').value;

  getElement('coExtra').innerHTML = t === 'Delivery' ? '<label>Delivery Location</label><input id="coDet" placeholder="Block / Room / Library / Ground">' : t === 'Pre-order' ? '<label>Pickup Time</label><input id="coDet" type="time">' : '<input id="coDet" type="hidden" value="Pickup at counter">';

  getElement('coPayExtra').innerHTML = p.includes('Card') ? '<input placeholder="Card number" maxlength="19"><div class="row"><input placeholder="MM/YY"><input placeholder="CVV" maxlength="4" type="password"></div>' : (p === 'JazzCash' || p === 'Easypaisa') ? `<label>${p} Mobile Number</label>
<input placeholder="03XX XXXXXXX">`: '';

}

function placeOrder() {

  const det = getElement('coDet').value.trim();
  if (!det) {
    return toast('Please fill the order details');
  }

  const s = store(cart[0].sid);

  orders.unshift({
    id: 'BU' + Date.now().toString().slice(-6),
    sid: s.id,
    enr: session.enr,
    name: session.name,

    items: cart.map(c => {
      const i = s.items.find(x => x.id === c.iid);
      return { n: i.name, q: c.q }
    }),
    total: cartTotal(),

    type: getElement('coType').value,
    detail: det,
    pay: getElement('coPay').value,
    status: 'Pending',
    time: new Date().toLocaleString()
  });

  cart = [];
  saveAll();
  location.href = 'orders.html';

}

/* ---------- ORDERS page ---------- */

function renderOrders() {

  const mine = orders.filter(o => o.enr === session.enr);

  getElement('ordersList').innerHTML = mine.length ? mine.map(o => `<div class="card">
<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px">
<b>#${o.id} · ${escapeHtml(store(o.sid)?.name || 'Outlet')}</b>
<span class="tag ${o.status}">${o.status}</span>
</div>
<p style="margin:8px 0;color:var(--mute);font-size:.9rem">${o.items.map(i => i.q + '× ' + escapeHtml(i.n)).join(', ')}</p>
<p style="font-size:.9rem">${o.type}: ${escapeHtml(o.detail)} · ${o.pay} · <b>${formatPrice(o.total)}</b>
</p>
<small style="color:var(--mute)">${o.time}</small>${o.status === 'Pending' ? `<div style="margin-top:8px">
<button class="btn red" onclick="cancelOrder('${o.id}')">Cancel Order</button>
</div>`: ''}</div>`).join('') : '<div class="card">You have not placed any orders yet. <a href="shops.html" style="color:var(--blue);font-weight:600">Browse outlets</a></div>';

}

function cancelOrder(id) {
  orders.find(o => o.id === id).status = 'Cancelled';
  saveAll();
  renderOrders()
}

/* ---------- SELLER dashboard page ---------- */

let sTabNo = 1;
let newImg = '';

function sTab(n) {
  sTabNo = n;
  renderSeller()
}
// turn a chosen photo into a small picture saved in the browser

function readPhoto(file, cb) {

  const r = new FileReader();

  r.onload = () => {
    const im = new Image();
    im.onload = () => {
      const c = document.createElement('canvas');
      const k = Math.min(1, 500 / Math.max(im.width, im.height));
      c.width = im.width * k;
      c.height = im.height * k;
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      cb(c.toDataURL('image/jpeg', .82))
    };
    im.src = r.result
  };

  r.readAsDataURL(file);

}

function pickNew(inp) {
  if (!inp.files[0]) {
    return;
  }
  readPhoto(inp.files[0], d => {
    newImg = d;
    getElement('niPrev').src = d;
    getElement('niPrev').classList.remove('hidden')
  })
}

function renderSeller() {

  const s = store(session.store);
  orders = loadData('bu_orders', []);

  getElement('sTitle').textContent = s.name + ' — Seller Dashboard';

  [1, 2, 3].forEach(i => getElement('t' + i).classList.toggle('on', i === sTabNo));

  const b = getElement('sBody');

  if (sTabNo === 1) {

    b.innerHTML = `<div class="card">
<h3 style="margin-bottom:10px">Add New Item</h3>
<div class="row">
<div>
<label>Name</label>
<input id="niName">
</div>
<div>
<label>Price (Rs.)</label>
<input id="niPrice" type="number" min="1">
</div>
<div>
<label>Picture (optional)</label>
<input id="niFile" type="file" accept="image/*" onchange="pickNew(this)">
</div>
</div>
<img id="niPrev" class="preview hidden" alt="">
<button class="btn" onclick="addItem()">+ Add Item</button>
</div>
    <div class="card">
<table>
<tr>
<th>Item</th>
<th>Price</th>
<th>
</th>
</tr>${s.items.map(i => `<tr>
<td>
<span class="cellflex">${img(i, i.name, 'thumb sm', 100, 100)}${escapeHtml(i.name)}</span>
</td>
<td>${formatPrice(i.price)}</td>
<td>
<button class="btn light" onclick="editItem(${i.id})">Edit</button> <button class="btn red" onclick="delItem(${i.id})">Delete</button>
</td>
</tr>`).join('') || '<tr><td colspan=3>No items.</td></tr>'}</table>
</div>`;

  } else if (sTabNo === 2) {

    b.innerHTML = `<div class="card">
<h3 style="margin-bottom:10px">Shop-wide Offer</h3>
<label>Offer Title</label>
<input id="ofTitle" value="${escapeHtml(s.offer.title)}" placeholder="e.g. Exam Week Deal">
<label>Discount %</label>
<input id="ofPct" type="number" min="0" max="90" value="${s.offer.pct}">
<label>Status</label>
<select id="ofOn">
<option value="1" ${s.offer.on ? 'selected' : ''}>Active</option>
<option value="0" ${!s.offer.on ? 'selected' : ''}>Off</option>
</select>
<button class="btn gold" onclick="saveOffer()">Save Offer</button>
</div>`;

  } else {

    const mine = orders.filter(o => o.sid === s.id);

    b.innerHTML = mine.length ? mine.map(o => `<div class="card">
<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px">
<b>#${o.id} · ${escapeHtml(o.name)} (${escapeHtml(o.enr)})</b>
<span class="tag ${o.status}">${o.status}</span>
</div>
<p style="margin:8px 0;font-size:.9rem">${o.items.map(i => i.q + '× ' + escapeHtml(i.n)).join(', ')}</p>
<p style="font-size:.9rem;color:var(--mute)">${o.type}: ${escapeHtml(o.detail)} · ${o.pay} · <b>${formatPrice(o.total)}</b>
</p>${o.status !== 'Cancelled' && o.status !== 'Completed' ? `<div style="margin-top:8px">
<select style="width:auto" onchange="setStatus('${o.id}',this.value)">${['Pending', 'Preparing', 'Ready', 'Completed'].map(x => `<option ${x === o.status ? 'selected' : ''}>${x}</option>`).join('')}</select>
</div>`: ''}</div>`).join('') : '<div class="card">No orders yet.</div>';

  }

}

function addItem() {

  const s = store(session.store);
  const n = getElement('niName').value.trim();
  const p = +getElement('niPrice').value;

  if (!n || !p) {
    return toast('Enter name and price');
  }

  s.items.push({
    id: Date.now(),
    name: n,
    price: p,
    img: newImg || PLACEHOLDER
  });
  newImg = '';
  saveAll();
  renderSeller();
  toast('Item added');

}

function delItem(id) {
  if (!confirm('Delete this item?')) {
    return;
  }
  const s = store(session.store);
  s.items = s.items.filter(i => i.id !== id);
  saveAll();
  renderSeller()
}

let editImg = '';

function editItem(id) {

  const i = store(session.store).items.find(x => x.id === id);
  editImg = '';

  getElement('modalHost').innerHTML = `<div class="modal">
<div class="box">
<h3 style="margin-bottom:12px">Edit Item</h3>
<label>Name</label>
<input id="eName" value="${escapeHtml(i.name)}">
<label>Price</label>
<input id="ePrice" type="number" value="${i.price}">
<label>Picture</label>${img(i, i.name, 'preview', 200, 150).replace('<img ', '<img id="ePrev" ')}<input type="file" accept="image/*" onchange="if(this.files[0])readPhoto(this.files[0],d=>{editImg=d;getElement('ePrev').src=d})">
<div style="display:flex;gap:8px">
<button class="btn light" onclick="getElement('modalHost').innerHTML=''">Cancel</button>
<button class="btn" onclick="saveEdit(${id})">Save</button>
</div>
</div>
</div>`;

}

function saveEdit(id) {
  const i = store(session.store).items.find(x => x.id === id);
  i.name = getElement('eName').value || i.name;
  i.price = +getElement('ePrice').value || i.price;
  if (editImg) {
    i.img = editImg;
  }
  saveAll();
  getElement('modalHost').innerHTML = '';
  renderSeller()
}

function saveOffer() {
  const s = store(session.store);
  s.offer = {
    title: getElement('ofTitle').value,
    pct: Math.min(90, Math.max(0, +getElement('ofPct').value || 0)),
    on: getElement('ofOn').value === '1'
  };
  saveAll();
  toast('Offer saved');
  renderSeller()
}

function setStatus(id, st) {
  orders.find(o => o.id === id).status = st;
  saveAll();
  renderSeller()
}

/* ---------- START: run the code for the current page ---------- */

renderHeader();
renderFooter();

if (page === 'seller-login') {
  getElement('slShop').innerHTML = stores.map(s => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)}</option>`).join('');
}

if (page === 'shops') {
  renderShops();
}

if (page === 'outlet') {
  renderOutlet();
}

if (page === 'cart') {
  renderCartPage();
}

if (page === 'orders') {
  renderOrders();
}

if (page === 'seller') {
  renderSeller();
}

if (page === 'role') {
  const n = getElement('statOutlets');
  const m = getElement('statItems');
  if (n) {
    n.textContent = stores.length;
  }
  if (m) {
    m.textContent = stores.reduce((a, s) => a + s.items.length, 0)
  }
}
