const products = [
  {
    id: 'p1',
    name: 'Essential Oversized Blazer',
    category: 'Women',
    price: 129,
    oldPrice: 160,
    badge: 'NEW',
    rating: 4.9,
    reviews: 128,
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'p2',
    name: 'Relaxed Linen Shirt',
    category: 'Men',
    price: 74,
    oldPrice: 94,
    badge: 'BESTSELLER',
    rating: 4.8,
    reviews: 92,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'p3',
    name: 'Studio Wide-Leg Trousers',
    category: 'Women',
    price: 96,
    oldPrice: 118,
    badge: 'SALE',
    rating: 4.7,
    reviews: 64,
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'p4',
    name: 'Minimal Leather Tote',
    category: 'Accessories',
    price: 118,
    oldPrice: null,
    badge: 'NEW',
    rating: 4.9,
    reviews: 77,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'p5',
    name: 'Everyday Knit Sweater',
    category: 'Women',
    price: 88,
    oldPrice: 110,
    badge: 'BESTSELLER',
    rating: 4.8,
    reviews: 141,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'p6',
    name: 'Structured Wool Coat',
    category: 'Men',
    price: 184,
    oldPrice: 220,
    badge: 'NEW',
    rating: 4.9,
    reviews: 54,
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'p7',
    name: 'Classic Ribbed Top',
    category: 'Women',
    price: 52,
    oldPrice: null,
    badge: 'SALE',
    rating: 4.7,
    reviews: 83,
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'p8',
    name: 'Leather Chelsea Boots',
    category: 'Accessories',
    price: 146,
    oldPrice: 176,
    badge: 'BESTSELLER',
    rating: 5,
    reviews: 46,
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80'
  }
];

const arrivals = [
  {
    id: 'a1',
    name: 'Luna Drape Trench',
    category: 'Women',
    price: 168,
    oldPrice: 198,
    badge: 'NEW',
    rating: 4.9,
    reviews: 31,
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'a2',
    name: 'Field Utility Jacket',
    category: 'Men',
    price: 142,
    oldPrice: null,
    badge: 'NEW',
    rating: 4.8,
    reviews: 29,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'a3',
    name: 'Crescent Crossbody',
    category: 'Accessories',
    price: 86,
    oldPrice: 96,
    badge: 'SALE',
    rating: 4.7,
    reviews: 41,
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'a4',
    name: 'Harbor Fine Knit',
    category: 'Women',
    price: 94,
    oldPrice: 112,
    badge: 'BESTSELLER',
    rating: 4.9,
    reviews: 52,
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80'
  }
];

const catalog = [...products, ...arrivals];
const wishlist = new Set(['p2', 'p7']);
const state = {
  cartCount: 2,
  activeFilter: 'ALL',
  searchQuery: '',
  toastTimer: null
};

function updateCartCount() {
  const countEls = document.querySelectorAll('[data-cart-count]');
  countEls.forEach((el) => {
    el.textContent = String(state.cartCount);
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 1800);
}

function productCardMarkup(product) {
  const isWishlisted = wishlist.has(product.id);
  const formattedPrice = `$${product.price}`;

  return `
    <article class="group overflow-hidden border border-border bg-white/75 transition duration-300 hover:-translate-y-1 hover:shadow-card">
      <div class="relative overflow-hidden">
        <img src="${product.image}" alt="${product.name}" class="h-72 w-full object-cover transition duration-500 group-hover:scale-105" />
        <div class="absolute left-3 top-3 flex items-center gap-2">
          <span class="rounded-full border border-white/80 bg-[#171513]/80 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">${product.badge}</span>
        </div>
        <button
          type="button"
          class="wishlist-toggle absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/75 text-[#171513] transition hover:bg-white ${isWishlisted ? 'text-terracotta' : 'text-[#171513]'}"
          data-id="${product.id}"
          aria-label="Toggle wishlist for ${product.name}"
        >
          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8">
            <path d="M12 20.5s-7.5-4.35-9.5-8.7C1 9.82 2.8 6 6.7 6c2.02 0 3.34 1.06 4.1 2.1C11.56 7.06 12.88 6 14.9 6c3.9 0 5.7 3.82 4.2 5.8-2 4.35-9.5 8.7-9.5 8.7Z"></path>
          </svg>
        </button>
      </div>

      <div class="p-4">
        <div class="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.18em] text-[#7a6d64]">
          <span>${product.category}</span>
          <span>★ ${product.rating}</span>
        </div>
        <h3 class="mt-3 text-xl font-medium text-ink">${product.name}</h3>
        <div class="mt-3 flex items-center gap-2 text-sm text-[#5d5753]">
          <span class="font-medium text-[#171513]">${formattedPrice}</span>
          ${product.oldPrice ? `<span class="text-[#8d837d] line-through">$${product.oldPrice}</span>` : ''}
        </div>
        <div class="mt-3 flex items-center justify-between">
          <div class="flex items-center gap-1 text-xs text-[#5d5753]">
            <span>★★★★★</span>
            <span>(${product.reviews})</span>
          </div>
          <button type="button" data-add-to-cart="${product.id}" class="add-to-cart rounded-full bg-[#171513] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#2d2825] focus:outline-none focus:ring-2 focus:ring-[#171513] focus:ring-offset-2 focus:ring-offset-white">
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderTrendingProducts() {
  const container = document.getElementById('trendProducts');
  if (!container) return;

  const items = products.filter((product) => {
    const query = state.searchQuery.trim().toLowerCase();
    return !query || product.name.toLowerCase().includes(query);
  });

  if (!items.length) {
    container.innerHTML = '<div class="col-span-full rounded border border-dashed border-border bg-white/60 p-8 text-center text-sm text-[#5d5753]">No matches found for your search.</div>';
    return;
  }

  container.innerHTML = items.map(productCardMarkup).join('');
  attachProductEvents();
}

function renderNewArrivals() {
  const container = document.getElementById('newArrivalProducts');
  if (!container) return;

  const filtered = arrivals.filter((product) => {
    const matchesCategory = state.activeFilter === 'ALL' || product.category === state.activeFilter;
    const query = state.searchQuery.trim().toLowerCase();
    const matchesSearch = !query || product.name.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  if (!filtered.length) {
    container.innerHTML = '<div class="col-span-full rounded border border-dashed border-border bg-white/60 p-8 text-center text-sm text-[#5d5753]">No arrivals match this filter.</div>';
    return;
  }

  container.innerHTML = filtered.map(productCardMarkup).join('');
  attachProductEvents();
}

function attachProductEvents() {
  document.querySelectorAll('.add-to-cart').forEach((button) => {
    button.addEventListener('click', (event) => {
      const productId = event.currentTarget.dataset.addToCart;
      const product = catalog.find((item) => item.id === productId);
      if (!product) return;
      state.cartCount += 1;
      updateCartCount();
      showToast('Added to bag');

      const originalText = event.currentTarget.textContent;
      event.currentTarget.textContent = 'Added ✓';
      event.currentTarget.disabled = true;
      setTimeout(() => {
        event.currentTarget.textContent = originalText;
        event.currentTarget.disabled = false;
      }, 1000);
    });
  });

  document.querySelectorAll('.wishlist-toggle').forEach((button) => {
    button.addEventListener('click', (event) => {
      const productId = event.currentTarget.dataset.id;
      if (wishlist.has(productId)) {
        wishlist.delete(productId);
        showToast('Removed from wishlist');
      } else {
        wishlist.add(productId);
        showToast('Added to wishlist');
      }
      renderTrendingProducts();
      renderNewArrivals();
    });
  });
}

function setActiveFilter(filter) {
  state.activeFilter = filter;
  document.querySelectorAll('.arrival-filter').forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle('active', isActive);
    button.classList.toggle('bg-[#171513]', isActive);
    button.classList.toggle('text-white', isActive);
    button.classList.toggle('border-[#171513]/10', isActive);
    button.classList.toggle('bg-white', !isActive);
    button.classList.toggle('text-ink', !isActive);
    button.classList.toggle('border-border', !isActive);
  });
  renderNewArrivals();
}

function openSearchModal() {
  const modal = document.getElementById('searchModal');
  if (!modal) return;
  modal.classList.remove('hidden');
  const input = document.getElementById('searchInput');
  setTimeout(() => input && input.focus(), 50);
}

function closeSearchModal() {
  const modal = document.getElementById('searchModal');
  if (!modal) return;
  modal.classList.add('hidden');
}

function updateSearchResults() {
  const resultsEl = document.getElementById('searchResults');
  if (!resultsEl) return;

  const query = state.searchQuery.trim().toLowerCase();
  const matches = catalog.filter((item) => !query || item.name.toLowerCase().includes(query));

  if (!matches.length) {
    resultsEl.innerHTML = '<p class="rounded-full border border-dashed border-border bg-white/50 px-4 py-3 text-sm text-[#5d5753]">No products match your search.</p>';
    return;
  }

  resultsEl.innerHTML = matches.slice(0, 5).map((item) => `
    <button type="button" class="search-result flex w-full items-center justify-between rounded-full border border-border bg-white px-4 py-3 text-left text-sm text-ink transition hover:border-[#171513]/20" data-search-id="${item.id}">
      <span>${item.name}</span>
      <span class="text-[#7a6d64]">$${item.price}</span>
    </button>
  `).join('');

  resultsEl.querySelectorAll('.search-result').forEach((button) => {
    button.addEventListener('click', () => {
      const productId = button.dataset.searchId;
      const product = catalog.find((item) => item.id === productId);
      if (!product) return;
      state.searchQuery = product.name;
      renderTrendingProducts();
      renderNewArrivals();
      closeSearchModal();
      document.getElementById('trendProducts')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function handleSearchInput(value) {
  state.searchQuery = value;
  renderTrendingProducts();
  renderNewArrivals();
  updateSearchResults();
}

function openMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  if (!menu) return;
  menu.classList.remove('hidden');
  requestAnimationFrame(() => menu.classList.remove('translate-x-full'));
  document.body.classList.add('overflow-hidden');
}

function closeMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  if (!menu) return;
  menu.classList.add('translate-x-full');
  setTimeout(() => menu.classList.add('hidden'), 250);
  document.body.classList.remove('overflow-hidden');
}

function setupMenuAndSearch() {
  const menuToggle = document.getElementById('menuToggle');
  const closeMenu = document.getElementById('closeMenu');
  const menuLinks = document.querySelectorAll('.mobile-nav-link');
  const searchButtons = Array.from(document.querySelectorAll('[data-open-search]')).filter((button) => !button.classList.contains('hidden'));
  const closeSearch = document.getElementById('closeSearch');
  const searchInput = document.getElementById('searchInput');
  const modal = document.getElementById('searchModal');

  menuToggle?.addEventListener('click', openMobileMenu);
  closeMenu?.addEventListener('click', closeMobileMenu);
  menuLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (href && href !== '#') {
        closeMobileMenu();
      }
    });
  });

  searchButtons.forEach((button) => {
    button.addEventListener('click', () => {
      openSearchModal();
      closeMobileMenu();
    });
  });

  closeSearch?.addEventListener('click', closeSearchModal);
  modal?.addEventListener('click', (event) => {
    if (event.target === modal) closeSearchModal();
  });
  searchInput?.addEventListener('input', (event) => handleSearchInput(event.target.value));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeSearchModal();
      closeMobileMenu();
    }
  });
}

function setupNewsletter() {
  const form = document.getElementById('newsletterForm');
  const emailInput = document.getElementById('newsletterEmail');
  const messageEl = document.getElementById('newsletterMessage');

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!email || !valid) {
      messageEl.textContent = 'Please enter a valid email address.';
      messageEl.className = 'mt-3 min-h-[20px] text-sm text-[#f4b3a5]';
      emailInput.focus();
      return;
    }

    messageEl.textContent = 'You\'re in — your 10% discount is on the way.';
    messageEl.className = 'mt-3 min-h-[20px] text-sm text-[#d8f7d2]';
    form.reset();
  });
}

function setupBackToTop() {
  const button = document.getElementById('backToTop');
  const toggleButton = () => {
    if (!button) return;
    if (window.scrollY > 300) {
      button.classList.remove('hidden');
    } else {
      button.classList.add('hidden');
    }
  };

  window.addEventListener('scroll', toggleButton);
  button?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  toggleButton();
}

function setupSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function initialize() {
  renderTrendingProducts();
  renderNewArrivals();
  updateCartCount();
  setupMenuAndSearch();
  setupNewsletter();
  setupBackToTop();
  setupSmoothAnchors();
  document.querySelectorAll('.arrival-filter').forEach((button) => {
    button.addEventListener('click', () => setActiveFilter(button.dataset.filter));
  });
  updateSearchResults();
}

initialize();
