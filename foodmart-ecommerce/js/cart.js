// ============================================
// CART FUNCTIONALITY
// ============================================

// DOM Elements
const cartBtn = document.getElementById("cartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const subtotalValue = document.getElementById("subtotalValue");
const discountValue = document.getElementById("discountValue");
const taxValue = document.getElementById("taxValue");
const deliveryValue = document.getElementById("deliveryValue");
const totalValue = document.getElementById("totalValue");
const couponInput = document.getElementById("couponInput");
const applyCouponBtn = document.getElementById("applyCouponBtn");
const couponMessage = document.getElementById("couponMessage");

// Add item to cart
function addToCart(id) {
  const existing = state.cart.find(item => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ id, quantity: 1 });
  }
  saveState();
  renderCart();
  openCart();
}

// Update item quantity
function updateQty(id, delta) {
  const item = state.cart.find(i => i.id === id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    state.cart = state.cart.filter(i => i.id !== id);
  }
  saveState();
  renderCart();
}

// Remove item from cart
function removeFromCart(id) {
  state.cart = state.cart.filter(item => item.id !== id);
  saveState();
  renderCart();
}

// Open cart drawer
function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

// Close cart drawer
function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

// Apply coupon code
function applyCoupon() {
  const code = couponInput.value.trim().toUpperCase();
  if (!code) {
    couponMessage.textContent = "Enter a coupon code.";
    return;
  }

  const rule = couponRules[code];
  const subtotal = getSummary().subtotal;

  if (!rule) {
    couponMessage.textContent = "Invalid coupon code.";
    state.coupon = null;
  } else if (subtotal < rule.minSubtotal) {
    couponMessage.textContent = `This coupon requires minimum order of ${formatINR(rule.minSubtotal)}.`;
    state.coupon = null;
  } else {
    state.coupon = code;
    couponMessage.textContent = rule.message;
  }

  saveState();
  renderCart();
}

// Render cart items and summary
function renderCart() {
  const cart = getCartDetailed();
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (!cart.length) {
    cartItems.innerHTML = `<div class="empty-state">Your cart is empty. Add some delicious food items.</div>`;
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <h4>${item.name}</h4>
          <p>${formatINR(item.price)} each</p>
          <div class="qty-row">
            <div class="qty-controls">
              <button onclick="updateQty(${item.id}, -1)">−</button>
              <strong>${item.quantity}</strong>
              <button onclick="updateQty(${item.id}, 1)">+</button>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
          </div>
        </div>
      </div>
    `).join("");
  }

  const summary = getSummary();
  subtotalValue.textContent = formatINR(summary.subtotal);
  discountValue.textContent = `- ${formatINR(summary.discount)}`;
  taxValue.textContent = formatINR(summary.tax);
  deliveryValue.textContent = formatINR(summary.delivery);
  totalValue.textContent = formatINR(summary.total);
}

// Event Listeners
if (cartBtn) cartBtn.addEventListener("click", openCart);
if (closeCartBtn) closeCartBtn.addEventListener("click", closeCart);
if (applyCouponBtn) applyCouponBtn.addEventListener("click", applyCoupon);

// Export functions to global scope for inline handlers
window.addToCart = addToCart;
window.updateQty = updateQty;
window.removeFromCart = removeFromCart;

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { addToCart, updateQty, removeFromCart, renderCart, openCart, closeCart, applyCoupon };
}