// ============================================================
// REWIND HUB CAFÉ — script.js
// ============================================================

// ── MENU DATA ───────────────────────────────────────────────
// Store your downloaded images in an "images" folder
// next to your index.html and name them as shown below.
// e.g.  images/espresso.jpg, images/cappuccino.jpg, etc.

const menuItems = [
  {
    id: 1,
    name: 'Espresso',
    price: 'R25',
    desc: 'Rich, bold, and full-bodied single shot',
    type: 'hot',
    img: 'images/espresso.jpg'
  },
  {
    id: 2,
    name: 'Cappuccino',
    price: 'R30',
    desc: 'Velvety foam over a double espresso',
    type: 'hot',
    img: 'images/cappuccino.jpg'
  },
  {
    id: 3,
    name: 'Latte',
    price: 'R35',
    desc: 'Smooth espresso with steamed milk layers',
    type: 'hot',
    img: 'images/latte.jpg'
  },
  {
    id: 4,
    name: 'Mocha',
    price: 'R38',
    desc: 'Espresso, chocolate, steamed milk & cream',
    type: 'hot',
    img: 'images/mocha.jpg'
  },
  {
    id: 5,
    name: 'Iced Cold Brew',
    price: 'R40',
    desc: 'Slow-steeped 24hr cold extraction',
    type: 'cold',
    img: 'images/cold-brew.jpg'
  },
  {
    id: 6,
    name: 'Choc Croissant',
    price: 'R22',
    desc: 'Flaky, buttery, and freshly baked daily',
    type: 'food',
    img: 'images/croissant.jpg'
  }
];

const specials = [
  'Caramel Cappuccino',    // Sunday
  'Hazelnut Latte',        // Monday
  'Vanilla Iced Coffee',   // Tuesday
  'Mocha Delight',         // Wednesday
  'Espresso Macchiato',    // Thursday
  'Pumpkin Spice Latte',   // Friday
  'Classic Americano'      // Saturday
];


// ── MENU RENDER ─────────────────────────────────────────────
function renderMenu(filter = 'all') {
  const grid = document.getElementById('menuGrid');
  const filtered = filter === 'all'
    ? menuItems
    : menuItems.filter(item => item.type === filter);

  grid.innerHTML = filtered.map(item => `
    <div class="menu-card reveal">
      <img src="${item.img}" alt="${item.name}" loading="lazy">
      <div class="menu-card-body">
        <div class="menu-card-top">
          <h3>${item.name}</h3>
          <span class="menu-price">${item.price}</span>
        </div>
        <p class="menu-desc">${item.desc}</p>
        <button class="menu-card-btn">Order Now</button>
      </div>
    </div>
  `).join('');

  setTimeout(() => observeReveal(), 50);
}


// ── FILTER ──────────────────────────────────────────────────
function filterMenu(type, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderMenu(type);
}


// ── TODAY'S SPECIAL ─────────────────────────────────────────
function changeSpecial() {
  const today = new Date().getDay();
  document.getElementById('specialName').textContent = specials[today];
}


// ── SUBSCRIBE ───────────────────────────────────────────────
function subscribe() {
  const input = document.getElementById('emailInput');
  if (input.value.includes('@')) {
    alert('You\'re subscribed! ☕ Thanks for joining.');
    input.value = '';
  } else {
    alert('Please enter a valid email address.');
  }
}


// ── NAV SCROLL ──────────────────────────────────────────────
const navbar = document.getElementById('navbar');
const topBtn = document.getElementById('topBtn');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 50);
  topBtn.classList.toggle('show', y > 300);
});


// ── COUNTER ANIMATION ───────────────────────────────────────
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  let current = 0;
  const step = Math.ceil(target / 60);

  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current.toLocaleString() + '+';
    if (current >= target) clearInterval(timer);
  }, 30);
}


// ── SCROLL REVEAL ───────────────────────────────────────────
function observeReveal() {
  const elements = document.querySelectorAll('.reveal:not(.visible)');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        const counter = entry.target.querySelector('.stat-num');
        if (counter) animateCounter(counter);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  elements.forEach(el => observer.observe(el));
}


// ── INIT (runs when page has fully loaded) ──────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderMenu();
  changeSpecial();
  observeReveal();
});