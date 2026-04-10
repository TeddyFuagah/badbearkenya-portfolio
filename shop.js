const cartBtn = document.getElementById('cart-btn');
const cartDrawer = document.getElementById('cart');
const cartClose = document.getElementById('cart-close');
const cartItemsEl = document.getElementById('cart-items');
const totalEl = document.getElementById('total');
const countEl = document.getElementById('cart-count');
const checkoutBtn = document.getElementById('checkout-btn');
const filterButtons = document.querySelectorAll('.filter-button');
const productButtons = document.querySelectorAll('.product-add');
const productCards = document.querySelectorAll('.product-card');

let cart = [];

const formatPrice = (price) => price.toLocaleString('en-KE');

function updateCart() {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  totalEl.textContent = formatPrice(total);
  countEl.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

  cartItemsEl.innerHTML = '';

  if (!cart.length) {
    cartItemsEl.innerHTML = '<p class="cart-empty">Add items from the store to see them here.</p>';
    return;
  }

  cart.forEach((item) => {
    const entry = document.createElement('div');
    entry.className = 'cart-item';
    entry.innerHTML = `
      <strong>${item.name}</strong>
      <small>${item.quantity} x KES ${formatPrice(item.price)}</small>
      <small>Subtotal: KES ${formatPrice(item.price * item.quantity)}</small>
    `;
    cartItemsEl.appendChild(entry);
  });
}

function addToCart(name, price) {
  const existing = cart.find((item) => item.name === name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ name, price, quantity: 1 });
  }
  updateCart();
  cartDrawer.classList.add('active');
}

function setFilter(category) {
  filterButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.category === category);
  });

  productCards.forEach((card) => {
    const cardCategory = card.dataset.category;
    const show = category === 'all' || cardCategory === category;
    card.style.display = show ? 'grid' : 'none';
  });
}

cartBtn.addEventListener('click', () => {
  cartDrawer.classList.toggle('active');
});

cartClose.addEventListener('click', () => {
  cartDrawer.classList.remove('active');
});

checkoutBtn.addEventListener('click', () => {
  if (!cart.length) {
    alert('Your cart is empty. Add items before checking out.');
    return;
  }
  alert('Checkout is coming soon. Thank you for shopping with BadBearKenya!');
});

productButtons.forEach((button) => {
  button.addEventListener('click', () => {
    addToCart(button.dataset.name, Number(button.dataset.price));
  });
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => setFilter(button.dataset.category));
});

updateCart();
