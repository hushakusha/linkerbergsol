// ============================================
//   LINKERBERG SOL — script.js
// ============================================

// ── PRODUCTS DATA ──
const products = [
  {
    id: 1,
    name: "1-Ply Toilet Paper",
    emoji: "🧻",
    desc: "Lightweight and economical. Perfect for high-traffic bathrooms and businesses.",
    price: 39.99,
    badge: "Best Value"
  },
  {
    id: 2,
    name: "2-Ply Toilet Paper",
    emoji: "🧻",
    desc: "Extra softness and strength. Our most popular household choice.",
    price: 59.99,
    badge: "Most Popular"
  },
  {
    id: 3,
    name: "Recycled Toilet Paper",
    emoji: "♻️",
    desc: "Eco-friendly choice made from 100% recycled fibres. Soft on you, kind to Earth.",
    price: 64.99,
    badge: "Eco Pick"
  },
  {
    id: 4,
    name: "All-Purpose Cleaner",
    emoji: "🫧",
    desc: "Powerful multi-surface cleaner. Tackles grease, grime, and bacteria with ease.",
    price: 49.99,
    badge: null
  },
  {
    id: 5,
    name: "Disinfectant Wipes",
    emoji: "🧼",
    desc: "Handy on-the-go wipes that kill 99.9% of germs. Perfect for kitchen and bathroom surfaces.",
    price: 44.99,
    badge: null
  },
  {
    id: 6,
    name: "Paper Towels",
    emoji: "🗒️",
    desc: "Absorbent, strong, and versatile. Ideal for spills, cleaning, and everyday tasks.",
    price: 34.99,
    badge: null
  }
];

// ── TESTIMONIALS DATA ──
const initialTestimonials = [
  {
    name: "Thandi Mokoena",
    loc: "Johannesburg",
    emoji: "👩🏾",
    stars: 5,
    product: "2-Ply Toilet Paper",
    text: "I switched to Linkerberg Sol last year and I'll never go back. The quality is fantastic and delivery is always on time!"
  },
  {
    name: "Pieter van Zyl",
    loc: "Cape Town",
    emoji: "👨🏻",
    stars: 5,
    product: "Recycled Toilet Paper",
    text: "Love that they have an eco option! Soft, strong, and guilt-free. Great company to support."
  },
  {
    name: "Nomsa Dlamini",
    loc: "Durban",
    emoji: "👩🏿",
    stars: 4,
    product: "Disinfectant Wipes",
    text: "The wipes are really effective. I use them every day in my kitchen. Would love a bigger pack option!"
  },
  {
    name: "Ruan Jacobs",
    loc: "Pretoria",
    emoji: "👨🏼",
    stars: 5,
    product: "All-Purpose Cleaner",
    text: "Honestly the best all-purpose cleaner I've used. Cuts through grease so quickly. Will be buying in bulk!"
  },
  {
    name: "Fatima Hendricks",
    loc: "Port Elizabeth",
    emoji: "👩🏽",
    stars: 5,
    product: "Paper Towels",
    text: "The paper towels are super absorbent. I bought a case and it's lasted months. Great value for money."
  },
  {
    name: "Sibo Nkosi",
    loc: "Bloemfontein",
    emoji: "👨🏿",
    stars: 4,
    product: "1-Ply Toilet Paper",
    text: "Good quality for a 1-ply. Buying for my office and everyone is happy. Fast shipping too."
  }
];

// ── STATE ──
let cart = {};
let selectedStars = 0;
let testimonials = [...initialTestimonials];

// ── RENDER PRODUCTS ──
function renderProducts() {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = products.map(p => {
    const qty = cart[p.id]?.qty || 0;
    return `
      <div class="product-card">
        <div class="product-img">
          ${p.emoji}
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        </div>
        <div class="product-body">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="product-footer">
            <span class="product-price">R${p.price.toFixed(2)}</span>
            ${qty === 0
              ? `<button class="add-to-cart" onclick="addToCart(${p.id})">+ Add to Cart</button>`
              : `<div class="qty-controls">
                  <button class="qty-btn" onclick="changeQty(${p.id}, -1)">−</button>
                  <span class="qty-num">${qty}</span>
                  <button class="qty-btn" onclick="changeQty(${p.id}, 1)">+</button>
                </div>`
            }
          </div>
        </div>
      </div>`;
  }).join('');
}

// ── RENDER TESTIMONIALS ──
function renderTestimonials() {
  const grid = document.getElementById('testimonialGrid');
  grid.innerHTML = testimonials.map(t => `
    <div class="testimonial-card">
      <div class="stars">${'★'.repeat(t.stars)}${'☆'.repeat(5 - t.stars)}</div>
      <p class="testimonial-text">"${t.text}"</p>
      <div class="testimonial-author">
        <div class="author-avatar">${t.emoji}</div>
        <div>
          <div class="author-name">${t.name}</div>
          <div class="author-loc">${t.loc} · ${t.product}</div>
        </div>
      </div>
    </div>
  `).join('');
}

// ── CART: ADD ──
function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!cart[id]) cart[id] = { ...p, qty: 0 };
  cart[id].qty++;
  updateCartUI();
  renderProducts();
  showToast(`${p.emoji} ${p.name} added to cart!`);
}

// ── CART: CHANGE QUANTITY ──
function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id].qty += delta;
  if (cart[id].qty <= 0) delete cart[id];
  updateCartUI();
  renderProducts();
}

// ── CART: REMOVE ITEM ──
function removeFromCart(id) {
  delete cart[id];
  updateCartUI();
  renderProducts();
}

// ── CART: UPDATE BADGE + DRAWER ──
function updateCartUI() {
  const total = Object.values(cart).reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cart-count').textContent = total;
  renderCartDrawer();
}

// ── CART: RENDER DRAWER CONTENTS ──
function renderCartDrawer() {
  const items = Object.values(cart);
  const el = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');

  if (items.length === 0) {
    el.innerHTML = '<p class="cart-empty">Your cart is empty.<br>Add some products!</p>';
    footer.style.display = 'none';
    return;
  }

  el.innerHTML = items.map(i => `
    <div class="cart-item">
      <div class="cart-item-icon">${i.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${i.name}</div>
        <div class="cart-item-price">R${i.price.toFixed(2)} × ${i.qty}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${i.id})">🗑</button>
    </div>
  `).join('');

  const totalVal = items.reduce((sum, i) => sum + (i.price * i.qty), 0);
  document.getElementById('cartTotal').textContent = `R${totalVal.toFixed(2)}`;
  footer.style.display = 'block';
}

// ── CART: OPEN / CLOSE ──
function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
}

// ── CART: CHECKOUT ──
function checkout() {
  showToast("🎉 Order placed! We'll be in touch soon.");
  cart = {};
  updateCartUI();
  closeCart();
}

// ── STAR PICKER ──
document.querySelectorAll('.star-pick').forEach(star => {
  star.addEventListener('mouseover', function () {
    const val = +this.dataset.val;
    document.querySelectorAll('.star-pick').forEach((s, i) => {
      s.classList.toggle('active', i < val);
    });
  });

  star.addEventListener('click', function () {
    selectedStars = +this.dataset.val;
  });

  star.addEventListener('mouseleave', function () {
    document.querySelectorAll('.star-pick').forEach((s, i) => {
      s.classList.toggle('active', i < selectedStars);
    });
  });
});

// ── SUBMIT REVIEW ──
function submitReview() {
  const name = document.getElementById('rName').value.trim();
  const loc  = document.getElementById('rLoc').value.trim();
  const prod = document.getElementById('rProduct').value;
  const text = document.getElementById('rText').value.trim();

  if (!name || !loc || !prod || !text || selectedStars === 0) {
    showToast('⚠️ Please fill in all fields and select a rating.');
    return;
  }

  testimonials.unshift({
    name,
    loc,
    emoji: '🙂',
    stars: selectedStars,
    product: prod,
    text
  });

  renderTestimonials();

  // Reset form
  document.getElementById('rName').value = '';
  document.getElementById('rLoc').value = '';
  document.getElementById('rProduct').value = '';
  document.getElementById('rText').value = '';
  selectedStars = 0;
  document.querySelectorAll('.star-pick').forEach(s => s.classList.remove('active'));

  const successMsg = document.getElementById('formSuccess');
  successMsg.style.display = 'block';
  setTimeout(() => successMsg.style.display = 'none', 4000);

  document.getElementById('testimonials').scrollIntoView({ behavior: 'smooth' });
}

// ── TOAST NOTIFICATION ──
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// ── FLOATING ROLLS ANIMATION (hero background) ──
function createFloatingRolls() {
  const container = document.getElementById('floatingRolls');
  for (let i = 0; i < 8; i++) {
    const roll = document.createElement('div');
    roll.className = 'roll';
    roll.innerHTML = '🧻';
    roll.style.cssText = `
      left: ${Math.random() * 100}%;
      font-size: ${Math.random() * 2 + 1.5}rem;
      animation-duration: ${Math.random() * 10 + 12}s;
      animation-delay: ${Math.random() * 10}s;
    `;
    container.appendChild(roll);
  }
}

// ── INIT: run when page loads ──
renderProducts();
renderTestimonials();
createFloatingRolls();