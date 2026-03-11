const PRODUCTS = [
  {
    id: 'p1',
    name: '晨雾蓝牙音箱',
    category: '数码',
    price: 499,
    baseRating: 4.7,
    baseReviews: 128,
    stock: 36,
    tags: ['桌面', '无线', '礼物'],
    colors: ['雾蓝', '炭灰', '米白'],
    sizes: ['标准'],
    description: '柔和低频与通透中频，适合日常书房与客厅氛围。',
    details: ['蓝牙 5.3', '12 小时续航', '铝合金机身', 'Type-C 快充']
  },
  {
    id: 'p2',
    name: '轻风极简背包',
    category: '出行',
    price: 368,
    baseRating: 4.5,
    baseReviews: 86,
    stock: 58,
    tags: ['通勤', '防泼水', '轻量'],
    colors: ['烟黑', '苔绿', '砂岩'],
    sizes: ['14 寸', '16 寸'],
    description: '城市通勤与短途旅行两用，重心贴背更轻松。',
    details: ['防泼水面料', '独立电脑仓', '背负减压']
  },
  {
    id: 'p3',
    name: '雾感玻璃香氛灯',
    category: '家居',
    price: 259,
    baseRating: 4.8,
    baseReviews: 214,
    stock: 40,
    tags: ['氛围', '疗愈', '礼物'],
    colors: ['晨曦白', '晚霞橘'],
    sizes: ['标准'],
    description: '柔光与香氛的组合，让空间更放松。',
    details: ['三档亮度', '安全断电', '香氛扩散']
  },
  {
    id: 'p4',
    name: '铂砂智能水杯',
    category: '健康',
    price: 229,
    baseRating: 4.4,
    baseReviews: 61,
    stock: 72,
    tags: ['饮水', '智能提醒', '轻便'],
    colors: ['银砂', '深空'],
    sizes: ['500ml'],
    description: '饮水提醒与温度显示，记录每日补水节奏。',
    details: ['温度显示', '智能提醒', '304 不锈钢']
  },
  {
    id: 'p5',
    name: '云石纹桌垫套装',
    category: '办公',
    price: 168,
    baseRating: 4.6,
    baseReviews: 92,
    stock: 120,
    tags: ['桌面', '质感', '整理'],
    colors: ['云雾灰', '米杏'],
    sizes: ['大号', '中号'],
    description: '提升桌面质感与效率的搭配组合。',
    details: ['防滑底纹', '防水易清洁', '耐磨耐刮']
  },
  {
    id: 'p6',
    name: '极夜旅行眼罩',
    category: '出行',
    price: 79,
    baseRating: 4.3,
    baseReviews: 44,
    stock: 140,
    tags: ['舒适', '旅行', '睡眠'],
    colors: ['墨黑', '沙灰'],
    sizes: ['标准'],
    description: '柔软贴合眼周，遮光效果更优秀。',
    details: ['慢回弹海绵', '透气内衬', '可调节弹力']
  },
  {
    id: 'p7',
    name: '暖砂玻璃茶具套装',
    category: '家居',
    price: 529,
    baseRating: 4.9,
    baseReviews: 187,
    stock: 24,
    tags: ['仪式感', '手工', '收藏'],
    colors: ['暖砂', '烟茶'],
    sizes: ['双人套装', '四人套装'],
    description: '通透玻璃与暖色釉面，喝茶也有仪式感。',
    details: ['耐高温玻璃', '手工吹制', '防烫手柄']
  },
  {
    id: 'p8',
    name: '静谧降噪耳机',
    category: '数码',
    price: 899,
    baseRating: 4.7,
    baseReviews: 154,
    stock: 32,
    tags: ['通勤', '降噪', '长续航'],
    colors: ['炭灰', '海盐白'],
    sizes: ['标准'],
    description: '深度降噪与高清通话，适合高频出行。',
    details: ['混合降噪', '30 小时续航', '快速充电']
  },
  {
    id: 'p9',
    name: '浮光床品四件套',
    category: '家居',
    price: 699,
    baseRating: 4.6,
    baseReviews: 73,
    stock: 55,
    tags: ['亲肤', '柔软', '高级感'],
    colors: ['雾粉', '海雾蓝'],
    sizes: ['1.5m', '1.8m'],
    description: '高支数面料，触感轻盈，质感细腻。',
    details: ['60 支纯棉', '细密缎纹', '可机洗']
  },
  {
    id: 'p10',
    name: '暮色手冲咖啡壶',
    category: '家居',
    price: 189,
    baseRating: 4.5,
    baseReviews: 69,
    stock: 90,
    tags: ['咖啡', '手冲', '仪式感'],
    colors: ['曜石黑', '浅沙'],
    sizes: ['600ml'],
    description: '鹅颈壶口更好控流，适合新手与进阶使用。',
    details: ['食品级不锈钢', '精准控流', '耐高温硅胶把手']
  }
];

const PALETTES = [
  ['#f4e2d8', '#dfeeea'],
  ['#f7eadf', '#e0efe7'],
  ['#f1e6d8', '#e8f1ee'],
  ['#f9ead4', '#dcebe7'],
  ['#f6e1d0', '#e3f2ed']
];

const STORAGE_KEYS = {
  users: 'os_users',
  currentUser: 'os_current_user',
  cart: 'os_cart',
  orders: 'os_orders',
  addresses: 'os_addresses',
  profile: 'os_profile',
  reviews: 'os_reviews'
};

const state = {
  view: 'shop',
  user: null,
  users: [],
  cart: [],
  orders: [],
  addresses: [],
  profile: { name: '', phone: '' },
  reviews: {},
  filters: {
    query: '',
    category: '全部',
    priceMin: '',
    priceMax: '',
    rating: 0,
    tags: new Set()
  },
  sort: 'popular',
  selectedProductId: null,
  selectedColor: '',
  selectedSize: '',
  selectedQty: 1,
  checkoutMode: 'cart',
  directItems: [],
  selectedPayment: '微信支付',
  pendingOrderId: null
};

const qs = (sel) => document.querySelector(sel);
const qsa = (sel) => Array.from(document.querySelectorAll(sel));

const storage = {
  get(key, fallback) {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    try {
      return JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

const formatPrice = (value) => `¥${value.toFixed(2)}`;

const notify = (message) => {
  const toast = qs('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
};

const imageStyle = (id, index = 0) => {
  const palette = PALETTES[(id.charCodeAt(0) + index) % PALETTES.length];
  return `background: linear-gradient(135deg, ${palette[0]}, ${palette[1]});`;
};

const loadState = () => {
  state.users = storage.get(STORAGE_KEYS.users, []);
  state.user = storage.get(STORAGE_KEYS.currentUser, null);
  state.cart = storage.get(STORAGE_KEYS.cart, []);
  state.orders = storage.get(STORAGE_KEYS.orders, []);
  state.addresses = storage.get(STORAGE_KEYS.addresses, []);
  state.profile = storage.get(STORAGE_KEYS.profile, { name: '', phone: '' });
  state.reviews = storage.get(STORAGE_KEYS.reviews, {});
  if (state.user && !state.profile.name) {
    state.profile.name = state.user.name || '';
  }
};

const saveState = () => {
  storage.set(STORAGE_KEYS.users, state.users);
  storage.set(STORAGE_KEYS.currentUser, state.user);
  storage.set(STORAGE_KEYS.cart, state.cart);
  storage.set(STORAGE_KEYS.orders, state.orders);
  storage.set(STORAGE_KEYS.addresses, state.addresses);
  storage.set(STORAGE_KEYS.profile, state.profile);
  storage.set(STORAGE_KEYS.reviews, state.reviews);
};

const getProductById = (id) => PRODUCTS.find((p) => p.id === id);

const displayRating = (product) => {
  const extra = state.reviews[product.id] || [];
  const totalReviews = product.baseReviews + extra.length;
  const totalScore = product.baseRating * product.baseReviews + extra.reduce((sum, r) => sum + r.rating, 0);
  return {
    rating: totalScore / Math.max(totalReviews, 1),
    count: totalReviews
  };
};

const renderNav = () => {
  qsa('.nav-link').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.nav === state.view);
  });
  const authButton = qs('#authButton');
  if (state.user) {
    authButton.textContent = `${state.user.name || state.user.email} · 退出`;
  } else {
    authButton.textContent = '登录 / 注册';
  }
};

const renderCategories = () => {
  const categories = ['全部', ...new Set(PRODUCTS.map((p) => p.category))];
  const chips = qs('#categoryChips');
  const strip = qs('#categoryStrip');
  chips.innerHTML = '';
  strip.innerHTML = '';
  categories.forEach((cat) => {
    const chip = document.createElement('button');
    chip.className = `chip ${state.filters.category === cat ? 'active' : ''}`;
    chip.textContent = cat;
    chip.addEventListener('click', () => {
      state.filters.category = cat;
      renderAll();
    });
    chips.appendChild(chip);

    const stripChip = document.createElement('button');
    stripChip.className = `chip ${state.filters.category === cat ? 'active' : ''}`;
    stripChip.textContent = cat;
    stripChip.addEventListener('click', () => {
      state.filters.category = cat;
      renderAll();
    });
    strip.appendChild(stripChip);
  });
};

const renderTags = () => {
  const tags = [...new Set(PRODUCTS.flatMap((p) => p.tags))];
  const tagBox = qs('#tagFilters');
  tagBox.innerHTML = '';
  tags.forEach((tag) => {
    const chip = document.createElement('button');
    chip.className = `tag ${state.filters.tags.has(tag) ? 'active' : ''}`;
    chip.textContent = tag;
    chip.addEventListener('click', () => {
      if (state.filters.tags.has(tag)) {
        state.filters.tags.delete(tag);
      } else {
        state.filters.tags.add(tag);
      }
      renderAll();
    });
    tagBox.appendChild(chip);
  });
};

const applyFiltersFromUI = () => {
  state.filters.query = qs('#searchInput').value.trim();
  state.filters.priceMin = qs('#priceMin').value;
  state.filters.priceMax = qs('#priceMax').value;
  state.filters.rating = parseFloat(qs('#ratingFilter').value);
  renderAll();
};

const clearFilters = () => {
  state.filters = {
    query: '',
    category: '全部',
    priceMin: '',
    priceMax: '',
    rating: 0,
    tags: new Set()
  };
  qs('#searchInput').value = '';
  qs('#priceMin').value = '';
  qs('#priceMax').value = '';
  qs('#ratingFilter').value = '0';
  renderAll();
};

const filterProducts = () => {
  const { query, category, priceMin, priceMax, rating, tags } = state.filters;
  return PRODUCTS.filter((product) => {
    const matchQuery = !query || `${product.name} ${product.description} ${product.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase());
    const matchCategory = category === '全部' || product.category === category;
    const matchMin = !priceMin || product.price >= Number(priceMin);
    const matchMax = !priceMax || product.price <= Number(priceMax);
    const currentRating = displayRating(product).rating;
    const matchRating = !rating || currentRating >= rating;
    const matchTags = !tags.size || product.tags.some((tag) => tags.has(tag));
    return matchQuery && matchCategory && matchMin && matchMax && matchRating && matchTags;
  });
};

const sortProducts = (list) => {
  switch (state.sort) {
    case 'price-asc':
      return [...list].sort((a, b) => a.price - b.price);
    case 'price-desc':
      return [...list].sort((a, b) => b.price - a.price);
    case 'rating-desc':
      return [...list].sort((a, b) => displayRating(b).rating - displayRating(a).rating);
    case 'newest':
      return [...list].sort((a, b) => b.id.localeCompare(a.id));
    default:
      return [...list].sort((a, b) => (displayRating(b).rating * displayRating(b).count) - (displayRating(a).rating * displayRating(a).count));
  }
};

const renderProducts = () => {
  const grid = qs('#productGrid');
  const list = sortProducts(filterProducts());
  grid.innerHTML = '';
  if (!list.length) {
    grid.innerHTML = '<div class="panel">暂无匹配商品，请调整筛选条件。</div>';
    return;
  }
  list.forEach((product) => {
    const ratingInfo = displayRating(product);
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-image" style="${imageStyle(product.id)}">${product.name.slice(0, 4)}</div>
      <div class="product-meta"><span>${product.category}</span><span>${ratingInfo.rating.toFixed(1)} ★</span></div>
      <div class="product-title">${product.name}</div>
      <div class="product-price">${formatPrice(product.price)}</div>
      <button class="primary ghost" data-action="detail">查看详情</button>
    `;
    card.querySelector('[data-action="detail"]').addEventListener('click', (event) => {
      event.stopPropagation();
      openProduct(product.id);
    });
    card.addEventListener('click', () => openProduct(product.id));
    grid.appendChild(card);
  });
};
const openProduct = (id) => {
  const product = getProductById(id);
  if (!product) return;
  state.selectedProductId = id;
  state.selectedColor = product.colors[0] || '';
  state.selectedSize = product.sizes[0] || '';
  state.selectedQty = 1;
  showView('product');
  renderProductDetail();
};

const renderProductDetail = () => {
  const product = getProductById(state.selectedProductId);
  if (!product) return;
  const ratingInfo = displayRating(product);
  qs('#productImage').style = imageStyle(product.id, 1);
  qs('#productImage').textContent = product.name.slice(0, 2);
  const thumbs = qs('#productThumbs');
  thumbs.innerHTML = '';
  [0, 1, 2].forEach((idx) => {
    const thumb = document.createElement('div');
    thumb.className = 'gallery-thumb';
    thumb.style = imageStyle(product.id, idx);
    thumb.addEventListener('click', () => {
      qs('#productImage').style = imageStyle(product.id, idx);
    });
    thumbs.appendChild(thumb);
  });
  qs('#productMeta').innerHTML = `<span>${product.category}</span><span>${ratingInfo.rating.toFixed(1)} ★ (${ratingInfo.count})</span><span>库存 ${product.stock}</span>`;
  qs('#productTitle').textContent = product.name;
  qs('#productDesc').textContent = product.description;
  qs('#productPrice').textContent = formatPrice(product.price);

  const colorWrap = qs('#variantColors');
  colorWrap.innerHTML = '';
  if (product.colors.length) {
    const label = document.createElement('label');
    label.textContent = '颜色';
    colorWrap.appendChild(label);
    product.colors.forEach((color) => {
      const option = document.createElement('span');
      option.className = `option ${state.selectedColor === color ? 'active' : ''}`;
      option.textContent = color;
      option.addEventListener('click', () => {
        state.selectedColor = color;
        renderProductDetail();
      });
      colorWrap.appendChild(option);
    });
  }

  const sizeWrap = qs('#variantSizes');
  sizeWrap.innerHTML = '';
  if (product.sizes.length) {
    const label = document.createElement('label');
    label.textContent = '规格';
    sizeWrap.appendChild(label);
    product.sizes.forEach((size) => {
      const option = document.createElement('span');
      option.className = `option ${state.selectedSize === size ? 'active' : ''}`;
      option.textContent = size;
      option.addEventListener('click', () => {
        state.selectedSize = size;
        renderProductDetail();
      });
      sizeWrap.appendChild(option);
    });
  }

  qs('#qtyValue').textContent = state.selectedQty;
  qs('#stockInfo').textContent = `库存 ${product.stock} 件`;

  const specs = qs('#productSpecs');
  specs.innerHTML = '<strong>规格亮点</strong><ul>' + product.details.map((d) => `<li>${d}</li>`).join('') + '</ul>';

  renderReviews(product);
};

const renderReviews = (product) => {
  const list = qs('#reviewList');
  const reviews = state.reviews[product.id] || [];
  const merged = [...reviews].sort((a, b) => b.time - a.time);
  if (!merged.length) {
    list.innerHTML = '<div class="review-card">暂无评价，成为第一个分享体验的人。</div>';
    return;
  }
  list.innerHTML = '';
  merged.forEach((review) => {
    const card = document.createElement('div');
    card.className = 'review-card';
    const date = new Date(review.time);
    card.innerHTML = `
      <div><strong>${review.user}</strong> · ${review.rating.toFixed(1)} ★</div>
      <div>${review.content}</div>
      <div class="hint">${date.toLocaleDateString()}</div>
    `;
    list.appendChild(card);
  });
};

const addToCart = (productId, quantity = 1, options = {}) => {
  const product = getProductById(productId);
  if (!product) return;
  const color = options.color || state.selectedColor || product.colors[0] || '';
  const size = options.size || state.selectedSize || product.sizes[0] || '';
  const existing = state.cart.find((item) => item.productId === productId && item.color === color && item.size === size);
  if (existing) {
    existing.qty = Math.min(existing.qty + quantity, product.stock);
  } else {
    state.cart.push({
      id: `c${Date.now()}`,
      productId,
      qty: Math.min(quantity, product.stock),
      color,
      size,
      selected: true
    });
  }
  saveState();
  renderCartCount();
  notify('已加入购物车');
};

const renderCartCount = () => {
  const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
  qs('#cartCount').textContent = count;
};
const renderCart = () => {
  const list = qs('#cartList');
  list.innerHTML = '';
  if (!state.cart.length) {
    list.innerHTML = '<div class="panel">购物车为空，去挑选喜欢的商品吧。</div>';
    qs('#selectAll').checked = false;
    renderCartSummary();
    return;
  }
  state.cart.forEach((item) => {
    const product = getProductById(item.productId);
    if (!product) return;
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <input type="checkbox" ${item.selected ? 'checked' : ''} />
      <div>
        <div class="product-title">${product.name}</div>
        <div class="hint">${item.color} · ${item.size}</div>
        <div class="product-price">${formatPrice(product.price)}</div>
      </div>
      <div class="stepper">
        <button data-action="minus">-</button>
        <span>${item.qty}</span>
        <button data-action="plus">+</button>
      </div>
      <div class="cart-item-actions">
        <button class="primary ghost" data-action="remove">删除</button>
      </div>
    `;
    const checkbox = row.querySelector('input[type="checkbox"]');
    checkbox.addEventListener('change', () => {
      item.selected = checkbox.checked;
      saveState();
      renderCartSummary();
    });
    row.querySelector('[data-action="minus"]').addEventListener('click', () => {
      item.qty = Math.max(1, item.qty - 1);
      saveState();
      renderCart();
      renderCartCount();
    });
    row.querySelector('[data-action="plus"]').addEventListener('click', () => {
      item.qty = Math.min(product.stock, item.qty + 1);
      saveState();
      renderCart();
      renderCartCount();
    });
    row.querySelector('[data-action="remove"]').addEventListener('click', () => {
      state.cart = state.cart.filter((c) => c.id !== item.id);
      saveState();
      renderCart();
      renderCartCount();
    });
    list.appendChild(row);
  });
  const allSelected = state.cart.length && state.cart.every((item) => item.selected);
  qs('#selectAll').checked = allSelected;
  renderCartSummary();
};

const getSelectedCartItems = () => state.cart.filter((item) => item.selected);

const renderCartSummary = () => {
  const selected = getSelectedCartItems();
  const subtotal = selected.reduce((sum, item) => {
    const product = getProductById(item.productId);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  qs('#selectedCount').textContent = `${selected.length} 件`;
  qs('#subtotal').textContent = formatPrice(subtotal);
  qs('#shipping').textContent = subtotal >= 399 || subtotal === 0 ? '¥0' : '¥20.00';
  qs('#total').textContent = formatPrice(subtotal + (subtotal >= 399 || subtotal === 0 ? 0 : 20));
};

const getCheckoutItems = () => {
  if (state.checkoutMode === 'direct') {
    return state.directItems;
  }
  return getSelectedCartItems();
};

const renderCheckout = () => {
  const items = getCheckoutItems();
  const addressBlock = qs('#checkoutAddress');
  if (!items.length) {
    addressBlock.innerHTML = '暂无可结算商品。';
    qs('#checkoutItems').innerHTML = '';
    qs('#checkoutSubtotal').textContent = '¥0';
    qs('#checkoutTotal').textContent = '¥0';
    return;
  }
  const defaultAddress = state.addresses.find((a) => a.isDefault) || state.addresses[0];
  if (defaultAddress) {
    addressBlock.innerHTML = `
      <strong>${defaultAddress.name}</strong> ${defaultAddress.phone}<br />
      ${defaultAddress.city} ${defaultAddress.detail}
    `;
  } else {
    addressBlock.innerHTML = '尚未添加收货地址，请先新增。';
  }

  const paymentOptions = ['微信支付', '支付宝', '银行卡'];
  const paymentWrap = qs('#paymentOptions');
  paymentWrap.innerHTML = '';
  paymentOptions.forEach((option) => {
    const btn = document.createElement('button');
    btn.className = `payment-option ${state.selectedPayment === option ? 'active' : ''}`;
    btn.textContent = option;
    btn.addEventListener('click', () => {
      state.selectedPayment = option;
      renderCheckout();
    });
    paymentWrap.appendChild(btn);
  });

  const list = qs('#checkoutItems');
  list.innerHTML = '';
  const subtotal = items.reduce((sum, item) => {
    const product = getProductById(item.productId);
    const price = product ? product.price : 0;
    sum += price * item.qty;
    const block = document.createElement('div');
    block.className = 'checkout-item';
    block.innerHTML = `
      <strong>${product ? product.name : ''}</strong>
      <div class="hint">${item.color} · ${item.size} × ${item.qty}</div>
      <div class="product-price">${formatPrice(price * item.qty)}</div>
    `;
    list.appendChild(block);
    return sum;
  }, 0);
  qs('#checkoutSubtotal').textContent = formatPrice(subtotal);
  qs('#checkoutTotal').textContent = formatPrice(subtotal);
};
const createOrder = () => {
  const items = getCheckoutItems();
  if (!items.length) {
    notify('请选择要结算的商品');
    return;
  }
  const address = state.addresses.find((a) => a.isDefault) || state.addresses[0];
  if (!address) {
    notify('请先添加收货地址');
    return;
  }
  const total = items.reduce((sum, item) => {
    const product = getProductById(item.productId);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  const order = {
    id: `O${Date.now()}`,
    items: items.map((i) => ({ ...i })),
    total,
    status: '待支付',
    createdAt: new Date().toISOString(),
    address,
    paymentMethod: state.selectedPayment,
    timeline: [{ status: '待支付', time: Date.now() }],
    trackingNo: `SF${Math.floor(Math.random() * 900000 + 100000)}`
  };
  state.orders.unshift(order);
  if (state.checkoutMode === 'cart') {
    const selectedIds = new Set(items.map((i) => i.id));
    state.cart = state.cart.filter((item) => !selectedIds.has(item.id));
  }
  state.checkoutMode = 'cart';
  state.directItems = [];
  saveState();
  renderCart();
  renderCartCount();
  renderOrders();
  renderOrderHistory();
  state.pendingOrderId = order.id;
  openModal('paymentModal');
  qs('#paymentInfo').textContent = `订单 ${order.id}，应付 ${formatPrice(order.total)}，支付方式：${order.paymentMethod}`;
};

const updateOrderStatus = (orderId, status) => {
  const order = state.orders.find((o) => o.id === orderId);
  if (!order) return;
  order.status = status;
  order.timeline.push({ status, time: Date.now() });
  saveState();
  renderOrders();
  renderOrderHistory();
};

const renderOrders = () => {
  const list = qs('#orderList');
  list.innerHTML = '';
  if (!state.user) {
    list.innerHTML = '<div class="panel">登录后查看订单信息。</div>';
    return;
  }
  if (!state.orders.length) {
    list.innerHTML = '<div class="panel">暂无订单，先去选购吧。</div>';
    return;
  }
  state.orders.forEach((order) => {
    const card = document.createElement('div');
    card.className = 'order-card';
    const date = new Date(order.createdAt).toLocaleString();
    const timelineLabels = ['待支付', '待发货', '已发货', '已完成'];
    const timeline = timelineLabels
      .map((label) => `<span style="${order.status === label || timelineLabels.indexOf(order.status) > timelineLabels.indexOf(label) ? 'background: #eef5f3; border-color: transparent;' : ''}">${label}</span>`)
      .join('');
    card.innerHTML = `
      <div class="order-status"><span class="status-dot"></span> ${order.status}</div>
      <div>订单号：${order.id} · ${date}</div>
      <div>共 ${order.items.length} 件商品 · 总计 ${formatPrice(order.total)}</div>
      <div class="timeline">${timeline}</div>
      <div class="cart-item-actions"></div>
    `;
    const actions = card.querySelector('.cart-item-actions');
    if (order.status === '待支付') {
      const payBtn = document.createElement('button');
      payBtn.className = 'primary';
      payBtn.textContent = '继续支付';
      payBtn.addEventListener('click', () => {
        state.pendingOrderId = order.id;
        qs('#paymentInfo').textContent = `订单 ${order.id}，应付 ${formatPrice(order.total)}，支付方式：${order.paymentMethod}`;
        openModal('paymentModal');
      });
      actions.appendChild(payBtn);
    }
    if (order.status === '待发货') {
      const remind = document.createElement('button');
      remind.className = 'primary ghost';
      remind.textContent = '提醒发货';
      remind.addEventListener('click', () => notify('已提醒商家尽快发货'));
      const ship = document.createElement('button');
      ship.className = 'primary';
      ship.textContent = '模拟发货';
      ship.addEventListener('click', () => updateOrderStatus(order.id, '已发货'));
      actions.appendChild(remind);
      actions.appendChild(ship);
    }
    if (order.status === '已发货') {
      const track = document.createElement('button');
      track.className = 'primary ghost';
      track.textContent = `查看物流 ${order.trackingNo}`;
      track.addEventListener('click', () => notify(`物流单号 ${order.trackingNo}，运输中`));
      const confirm = document.createElement('button');
      confirm.className = 'primary';
      confirm.textContent = '确认收货';
      confirm.addEventListener('click', () => updateOrderStatus(order.id, '已完成'));
      actions.appendChild(track);
      actions.appendChild(confirm);
    }
    if (order.status === '已完成') {
      const rebuy = document.createElement('button');
      rebuy.className = 'primary ghost';
      rebuy.textContent = '再次购买';
      rebuy.addEventListener('click', () => {
        order.items.forEach((item) => addToCart(item.productId, item.qty, item));
        showView('cart');
      });
      actions.appendChild(rebuy);
    }
    list.appendChild(card);
  });
};
const renderProfile = () => {
  const email = qs('#profileEmail');
  if (!state.user) {
    email.value = '';
    qs('#profileName').value = '';
    qs('#profilePhone').value = '';
    qs('#addressList').innerHTML = '<div class="hint">请先登录以管理信息。</div>';
    qs('#orderHistory').innerHTML = '';
    return;
  }
  qs('#profileName').value = state.profile.name || '';
  email.value = state.user.email;
  qs('#profilePhone').value = state.profile.phone || '';
  renderAddresses();
  renderOrderHistory();
};

const renderAddresses = () => {
  const list = qs('#addressList');
  list.innerHTML = '';
  if (!state.addresses.length) {
    list.innerHTML = '<div class="hint">暂无地址，点击新增地址。</div>';
    return;
  }
  state.addresses.forEach((address) => {
    const item = document.createElement('div');
    item.className = 'address-item';
    item.innerHTML = `
      <strong>${address.name}</strong> ${address.phone}<br />
      ${address.city} ${address.detail}
      <div class="cart-item-actions">
        <button class="primary ghost" data-action="edit">编辑</button>
        <button class="primary ghost" data-action="delete">删除</button>
        <button class="primary" data-action="default">${address.isDefault ? '默认地址' : '设为默认'}</button>
      </div>
    `;
    item.querySelector('[data-action="edit"]').addEventListener('click', () => openAddressModal(address));
    item.querySelector('[data-action="delete"]').addEventListener('click', () => {
      state.addresses = state.addresses.filter((a) => a.id !== address.id);
      if (!state.addresses.some((a) => a.isDefault) && state.addresses.length) {
        state.addresses[0].isDefault = true;
      }
      saveState();
      renderAddresses();
      renderCheckout();
    });
    item.querySelector('[data-action="default"]').addEventListener('click', () => {
      state.addresses.forEach((a) => {
        a.isDefault = a.id === address.id;
      });
      saveState();
      renderAddresses();
      renderCheckout();
    });
    list.appendChild(item);
  });
};

const renderOrderHistory = () => {
  const list = qs('#orderHistory');
  if (!state.orders.length) {
    list.innerHTML = '<div class="hint">暂无订单记录。</div>';
    return;
  }
  list.innerHTML = '';
  state.orders.slice(0, 3).forEach((order) => {
    const item = document.createElement('div');
    item.className = 'address-item';
    item.innerHTML = `
      <div>${order.id}</div>
      <div class="hint">${order.status} · ${formatPrice(order.total)}</div>
    `;
    list.appendChild(item);
  });
};

const showView = (view) => {
  if (!state.user && ['cart', 'orders', 'profile', 'checkout'].includes(view)) {
    state.view = 'shop';
    openAuth();
    return;
  }
  state.view = view;
  qsa('.view').forEach((section) => {
    section.classList.toggle('view-active', section.id === `view-${view}`);
  });
  renderNav();
  if (view === 'cart') renderCart();
  if (view === 'checkout') renderCheckout();
  if (view === 'orders') renderOrders();
  if (view === 'profile') renderProfile();
};

const openModal = (id) => {
  qs(`#${id}`).classList.add('open');
};

const closeModal = (id) => {
  qs(`#${id}`).classList.remove('open');
};

const openAuth = () => {
  openModal('authModal');
};

const switchTab = (tab) => {
  qsa('.tab').forEach((btn) => btn.classList.toggle('active', btn.dataset.tab === tab));
  qs('#loginPanel').classList.toggle('hidden', tab !== 'login');
  qs('#registerPanel').classList.toggle('hidden', tab !== 'register');
};

const handleLogin = () => {
  const email = qs('#loginEmail').value.trim();
  if (!email) {
    notify('请输入邮箱');
    return;
  }
  const user = state.users.find((u) => u.email === email);
  if (!user) {
    notify('该邮箱未注册，请先注册');
    switchTab('register');
    qs('#registerEmail').value = email;
    return;
  }
  state.user = user;
  saveState();
  closeModal('authModal');
  renderNav();
  renderProfile();
  notify('登录成功');
};

const handleRegister = () => {
  const email = qs('#registerEmail').value.trim();
  const name = qs('#registerName').value.trim();
  if (!email) {
    notify('请输入邮箱');
    return;
  }
  if (state.users.some((u) => u.email === email)) {
    notify('邮箱已注册，请直接登录');
    switchTab('login');
    qs('#loginEmail').value = email;
    return;
  }
  const user = { id: `u${Date.now()}`, email, name: name || '新用户' };
  state.users.push(user);
  state.user = user;
  state.profile.name = user.name;
  saveState();
  closeModal('authModal');
  renderNav();
  renderProfile();
  notify('注册成功');
};

const handleLogout = () => {
  state.user = null;
  saveState();
  renderNav();
  showView('shop');
  notify('已退出登录');
};

const submitReview = () => {
  if (!state.user) {
    openAuth();
    return;
  }
  const rating = parseFloat(qs('#reviewRating').value);
  const content = qs('#reviewContent').value.trim();
  if (!content) {
    notify('请填写评价内容');
    return;
  }
  const productId = state.selectedProductId;
  if (!state.reviews[productId]) state.reviews[productId] = [];
  state.reviews[productId].push({
    user: state.user.name || state.user.email,
    rating,
    content,
    time: Date.now()
  });
  saveState();
  closeModal('reviewModal');
  qs('#reviewContent').value = '';
  renderProductDetail();
  renderProducts();
  notify('评价已提交');
};

const openAddressModal = (address = null) => {
  qs('#addressId').value = address ? address.id : '';
  qs('#addressName').value = address ? address.name : '';
  qs('#addressPhone').value = address ? address.phone : '';
  qs('#addressCity').value = address ? address.city : '';
  qs('#addressDetail').value = address ? address.detail : '';
  qs('#addressDefault').checked = address ? address.isDefault : state.addresses.length === 0;
  openModal('addressModal');
};

const saveAddress = (event) => {
  event.preventDefault();
  const id = qs('#addressId').value || `a${Date.now()}`;
  const address = {
    id,
    name: qs('#addressName').value.trim(),
    phone: qs('#addressPhone').value.trim(),
    city: qs('#addressCity').value.trim(),
    detail: qs('#addressDetail').value.trim(),
    isDefault: qs('#addressDefault').checked
  };
  if (address.isDefault) {
    state.addresses.forEach((a) => (a.isDefault = false));
  }
  const existingIndex = state.addresses.findIndex((a) => a.id === id);
  if (existingIndex >= 0) {
    state.addresses[existingIndex] = address;
  } else {
    state.addresses.push(address);
  }
  if (!state.addresses.some((a) => a.isDefault)) {
    state.addresses[0].isDefault = true;
  }
  saveState();
  closeModal('addressModal');
  renderAddresses();
  renderCheckout();
};
const initEvents = () => {
  qsa('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showView(btn.dataset.nav);
      qs('#mobileDrawer').style.display = 'none';
    });
  });

  qs('#authButton').addEventListener('click', () => {
    if (state.user) {
      handleLogout();
    } else {
      openAuth();
    }
  });

  qs('#cartToggle').addEventListener('click', () => showView('cart'));
  qs('#searchToggle').addEventListener('click', () => {
    qs('#searchInput').focus();
  });

  qs('#mobileMenu').addEventListener('click', () => {
    const drawer = qs('#mobileDrawer');
    drawer.style.display = drawer.style.display === 'flex' ? 'none' : 'flex';
  });

  qs('#heroShop').addEventListener('click', () => showView('shop'));
  qs('#heroExplore').addEventListener('click', () => {
    qs('#categoryStrip').scrollIntoView({ behavior: 'smooth' });
  });

  qs('#searchButton').addEventListener('click', applyFiltersFromUI);
  qs('#applyFilters').addEventListener('click', applyFiltersFromUI);
  qs('#clearFilters').addEventListener('click', clearFilters);
  qs('#sortSelect').addEventListener('change', (event) => {
    state.sort = event.target.value;
    renderProducts();
  });

  qs('#filterToggle').addEventListener('click', () => {
    const panel = qs('#filtersPanel');
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
  });

  qs('#qtyMinus').addEventListener('click', () => {
    state.selectedQty = Math.max(1, state.selectedQty - 1);
    qs('#qtyValue').textContent = state.selectedQty;
  });
  qs('#qtyPlus').addEventListener('click', () => {
    const product = getProductById(state.selectedProductId);
    if (!product) return;
    state.selectedQty = Math.min(product.stock, state.selectedQty + 1);
    qs('#qtyValue').textContent = state.selectedQty;
  });

  qs('#addToCart').addEventListener('click', () => {
    if (!state.user) {
      openAuth();
      return;
    }
    addToCart(state.selectedProductId, state.selectedQty);
  });

  qs('#buyNow').addEventListener('click', () => {
    if (!state.user) {
      openAuth();
      return;
    }
    const product = getProductById(state.selectedProductId);
    if (!product) return;
    state.checkoutMode = 'direct';
    state.directItems = [{
      id: `d${Date.now()}`,
      productId: product.id,
      qty: state.selectedQty,
      color: state.selectedColor,
      size: state.selectedSize,
      selected: true
    }];
    showView('checkout');
  });

  qs('#writeReview').addEventListener('click', () => {
    if (!state.user) {
      openAuth();
      return;
    }
    openModal('reviewModal');
  });

  qs('#submitReview').addEventListener('click', submitReview);

  qsa('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });

  qsa('.tab').forEach((tab) => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });

  qs('#loginSubmit').addEventListener('click', handleLogin);
  qs('#registerSubmit').addEventListener('click', handleRegister);

  qs('#selectAll').addEventListener('change', (event) => {
    const checked = event.target.checked;
    state.cart.forEach((item) => (item.selected = checked));
    saveState();
    renderCart();
  });

  qs('#clearCart').addEventListener('click', () => {
    state.cart = [];
    saveState();
    renderCart();
    renderCartCount();
  });

  qs('#checkout').addEventListener('click', () => {
    if (!getSelectedCartItems().length) {
      notify('请选择要结算的商品');
      return;
    }
    showView('checkout');
  });

  qs('#placeOrder').addEventListener('click', createOrder);

  qs('#payNow').addEventListener('click', () => {
    const orderId = state.pendingOrderId;
    if (!orderId) return;
    updateOrderStatus(orderId, '待发货');
    closeModal('paymentModal');
    notify('支付成功');
  });

  qs('#refreshOrders').addEventListener('click', () => renderOrders());

  qs('#profileForm').addEventListener('submit', (event) => {
    event.preventDefault();
    state.profile.name = qs('#profileName').value.trim();
    state.profile.phone = qs('#profilePhone').value.trim();
    if (state.user) {
      state.user.name = state.profile.name || state.user.name;
      const idx = state.users.findIndex((u) => u.id === state.user.id);
      if (idx >= 0) state.users[idx] = state.user;
    }
    saveState();
    renderNav();
    notify('信息已保存');
  });

  qs('#addAddress').addEventListener('click', () => openAddressModal());
  qs('#manageAddress').addEventListener('click', () => openAddressModal());
  qs('#addressForm').addEventListener('submit', saveAddress);
};

const renderAll = () => {
  renderCategories();
  renderTags();
  renderProducts();
  renderCartCount();
  renderNav();
};

const init = () => {
  loadState();
  renderAll();
  initEvents();
};

document.addEventListener('DOMContentLoaded', init);
