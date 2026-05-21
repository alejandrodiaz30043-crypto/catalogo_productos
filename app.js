const JSON_URL = 'products.json';

// Imágenes de Unsplash alineadas con cada producto
const IMG = {
  1:  'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=300&fit=crop', // ASUS ZenBook
  2:  'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop', // Mouse Logitech MX
  3:  'https://images.unsplash.com/photo-1527443224154-c4a573d5f5a9?w=400&h=300&fit=crop', // Monitor 27 Dell
  4:  'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop', // Teclado Keychron
  5:  'https://images.unsplash.com/photo-1611186871525-9a7b2a9b6734?w=400&h=300&fit=crop', // MacBook Air M2
  6:  'https://images.unsplash.com/photo-1593640408182-31c228210f5a?w=400&h=300&fit=crop', // Monitor LG Ultrawide
  7:  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop', // Sony WH-1000XM4
  8:  'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=300&fit=crop', // HP Pavilion 15
  9:  'https://images.unsplash.com/photo-1625201608798-e59a43f5a0b9?w=400&h=300&fit=crop', // Hub USB-C Anker
  10: 'https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=400&h=300&fit=crop', // ASUS ProArt 24
  11: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop',   // ThinkPad E14
  12: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&h=300&fit=crop', // Razer DeathAdder
  13: 'https://images.unsplash.com/photo-1561112078-7d24e04c3407?w=400&h=300&fit=crop',   // Logitech MX Keys
  14: 'https://images.unsplash.com/photo-1601944177325-f8867652837f?w=400&h=300&fit=crop', // Samsung Odyssey G5
  15: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=300&fit=crop', // Dell Inspiron 16
  16: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=300&fit=crop', // Soporte ventilador laptop
  17: 'https://images.unsplash.com/photo-1547119957-637f8679db1e?w=400&h=300&fit=crop',   // BenQ ZOWIE 24
  18: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&h=300&fit=crop', // Acer Nitro 5 gaming
  19: 'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=400&h=300&fit=crop', // Webcam Logitech C920
  20: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400&h=300&fit=crop', // Micrófono HyperX
  21: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',   // Gigabyte M27Q KVM
  22: 'https://images.unsplash.com/photo-1610465299996-30f240ac2b1c?w=400&h=300&fit=crop', // ASUS ROG Zephyrus
  23: 'https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?w=400&h=300&fit=crop', // Pad mouse extragrande
  24: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop', // Barra de sonido Xiaomi
  25: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=300&fit=crop', // ViewSonic 16 portable
  26: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop', // MacBook Pro M3
  27: 'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=400&h=300&fit=crop', // WD My Passport 2TB
  28: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&h=300&fit=crop', // Kingston USB-C 128GB
  29: 'https://images.unsplash.com/photo-1579393519013-701e27d8b7c8?w=400&h=300&fit=crop', // MSI Optix 27
  30: 'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=400&h=300&fit=crop', // Huawei MateBook D16
  31: 'https://images.unsplash.com/photo-1626908013943-df94de54984c?w=400&h=300&fit=crop', // Wacom Intuos M
  32: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=300&fit=crop', // Cargador GaN Ugreen
  33: 'https://images.unsplash.com/photo-1621274283580-d9f10fa0c85e?w=400&h=300&fit=crop', // LG UltraGear OLED
  34: 'https://images.unsplash.com/photo-1593642634315-48f5414c3ad9?w=400&h=300&fit=crop', // Lenovo IdeaPad Slim
  35: 'https://images.unsplash.com/photo-1565098772267-60af42b81ef2?w=400&h=300&fit=crop', // Lámpara Baseus monitor
  36: 'https://images.unsplash.com/photo-1558618047-f4e20a71b986?w=400&h=300&fit=crop',   // Adaptador Bluetooth TP-Link
  37: 'https://images.unsplash.com/photo-1623282033815-40b05d96c903?w=400&h=300&fit=crop', // Samsung T55 curvo
  38: 'https://images.unsplash.com/photo-1542393545-10f5cde2c810?w=400&h=300&fit=crop',   // Surface Laptop 5
  39: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',   // Cable HDMI 2.1
  40: 'https://images.unsplash.com/photo-1527515637462-cff94ebb57f7?w=400&h=300&fit=crop', // Kit limpieza pantallas
};

const FALLBACK = 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=300&fit=crop';

let allProducts = [], activeCategory = 'all', searchQuery = '';

const $ = (id) => document.getElementById(id);
const grid         = $('products-grid');
const searchInput  = $('search-input');
const filterBtns   = document.querySelectorAll('.filter-btn');
const totalValueEl = $('total-value');
const visibleCountEl = $('visible-count');
const avgPriceEl   = $('avg-price');
const resultsLabel = $('results-label');
const emptyState   = $('empty-state');

const formatCOP = (n) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

const getImg = (p) => IMG[p.id] ?? FALLBACK;

const BADGE = {
  laptops:     '💻 Laptop',
  monitors:    '🖥️ Monitor',
  accessories: '🎧 Accesorio',
};

function createCard(product, imgSrc, i) {
  const delay = Math.min(i * 0.04, 0.6);
  return `
    <li class="product-card" style="--delay:${delay}s" data-id="${product.id}">
      <figure class="product-card__figure">
        <img class="product-card__img" src="${imgSrc}" alt="${product.name}" loading="lazy"
          onerror="this.onerror=null;this.src='https://placehold.co/400x300/dbeafe/2563eb?text=Sin+imagen'"/>
        <figcaption class="product-card__badge badge--${product.category}">${BADGE[product.category] ?? product.category}</figcaption>
      </figure>
      <section class="product-card__body">
        <h3 class="product-card__name">${product.name}</h3>
      </section>
      <footer class="product-card__footer">
        <p class="product-card__price">${formatCOP(product.price)}</p>
        <span class="product-card__id">#${String(product.id).padStart(3, '0')}</span>
      </footer>
    </li>`.trim();
}

function renderProducts(products) {
  grid.innerHTML = '';
  emptyState.classList.toggle('hidden', products.length > 0);
  if (!products.length) return;
  grid.innerHTML = products.map((p, i) => createCard(p, getImg(p), i)).join('');
}

function updateStats(filtered) {
  const total = filtered.reduce((acc, p) => acc + p.price, 0);
  const grand = allProducts.reduce((acc, p) => acc + p.price, 0);
  const avg   = filtered.length ? Math.round(total / filtered.length) : 0;

  [totalValueEl, visibleCountEl, avgPriceEl].forEach((el) => {
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = '';
  });

  totalValueEl.textContent   = formatCOP(grand);
  visibleCountEl.textContent = `${filtered.length} / ${allProducts.length}`;
  avgPriceEl.textContent     = formatCOP(avg);
  resultsLabel.textContent   = filtered.length === allProducts.length
    ? `Mostrando los ${filtered.length} productos`
    : `${filtered.length} resultado${filtered.length !== 1 ? 's' : ''} encontrado${filtered.length !== 1 ? 's' : ''}`;
}

function getFiltered() {
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const q = norm(searchQuery);
  return allProducts.filter((p) =>
    (activeCategory === 'all' || p.category === activeCategory) &&
    norm(p.name).includes(q)
  );
}

function update() {
  const filtered = getFiltered();
  updateStats(filtered);
  renderProducts(filtered);
}

async function loadProducts() {
  grid.innerHTML = `<li style="grid-column:1/-1;text-align:center;padding:2rem;color:#94a3b8">Cargando productos…</li>`;
  try {
    const res = await fetch(JSON_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    allProducts = await res.json();
    update();
  } catch (e) {
    grid.innerHTML = `<li style="grid-column:1/-1;text-align:center;padding:2rem;color:#ef4444">⚠️ No se pudieron cargar los productos.<br><small>${e.message}</small></li>`;
  }
}

let debounce;
searchInput.addEventListener('input', (e) => {
  clearTimeout(debounce);
  debounce = setTimeout(() => { searchQuery = e.target.value.trim(); update(); }, 250);
});

filterBtns.forEach((btn) => btn.addEventListener('click', () => {
  filterBtns.forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  activeCategory = btn.dataset.category;
  update();
}));

loadProducts();
