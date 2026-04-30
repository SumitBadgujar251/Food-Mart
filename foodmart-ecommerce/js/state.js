// ============================================
// STATE MANAGEMENT
// ============================================

const state = {
  cart: JSON.parse(localStorage.getItem("foodmart-cart") || "[]"),
  coupon: JSON.parse(localStorage.getItem("foodmart-coupon") || "null"),
  orders: JSON.parse(localStorage.getItem("foodmart-orders") || "[]"),
  contacts: JSON.parse(localStorage.getItem("foodmart-contacts") || "[]")
};

// Save state to localStorage
function saveState() {
  localStorage.setItem("foodmart-cart", JSON.stringify(state.cart));
  localStorage.setItem("foodmart-coupon", JSON.stringify(state.coupon));
  localStorage.setItem("foodmart-orders", JSON.stringify(state.orders));
  localStorage.setItem("foodmart-contacts", JSON.stringify(state.contacts));
}

// Get cart items with full product details
function getCartDetailed() {
  return state.cart.map(item => {
    const product = products.find(p => p.id === item.id);
    return { ...product, quantity: item.quantity };
  }).filter(Boolean);
}

// Calculate order summary
function getSummary() {
  const cart = getCartDetailed();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  let delivery = subtotal === 0 ? 0 : subtotal >= 299 ? 49 : 79;
  let discount = 0;

  if (state.coupon) {
    const rule = couponRules[state.coupon];
    if (rule && subtotal >= rule.minSubtotal) {
      if (rule.type === "percent") {
        discount = Math.min((subtotal * rule.value) / 100, rule.maxDiscount);
      }
      if (rule.type === "shipping") {
        delivery = 0;
      }
    }
  }

  const taxableAmount = Math.max(subtotal - discount, 0);
  const tax = taxableAmount * 0.05;
  const total = taxableAmount + tax + delivery;

  return { subtotal, discount, tax, delivery, total };
}

// Format price in INR
function formatINR(value) {
  return `₹${value.toFixed(0)}`;
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { state, saveState, getCartDetailed, getSummary, formatINR };
}