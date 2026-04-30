// ============================================
// CHECKOUT FUNCTIONALITY
// ============================================

// DOM Elements
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutModal = document.getElementById("checkoutModal");
const closeCheckoutBtn = document.getElementById("closeCheckoutBtn");
const checkoutTotal = document.getElementById("checkoutTotal");
const checkoutForm = document.getElementById("checkoutForm");
const successModal = document.getElementById("successModal");
const successText = document.getElementById("successText");
const continueShoppingBtn = document.getElementById("continueShoppingBtn");
const paymentRadios = document.querySelectorAll('input[name="paymentMethod"]');
const cardFields = document.getElementById("cardFields");
const upiFields = document.getElementById("upiFields");

// Validate payment details
function validatePayment(method) {
  if (method === "Card") {
    const cardName = document.getElementById("cardName").value.trim();
    const cardNumber = document.getElementById("cardNumber").value.replace(/\s/g, "");
    const cardExpiry = document.getElementById("cardExpiry").value.trim();
    const cardCvv = document.getElementById("cardCvv").value.trim();

    if (!cardName || cardNumber.length < 16 || !/^\d{2}\/\d{2}$/.test(cardExpiry) || cardCvv.length !== 3) {
      alert("Please enter valid card details.");
      return false;
    }
  }

  if (method === "UPI") {
    const upiId = document.getElementById("upiId").value.trim();
    if (!/^[\w.-]+@[\w.-]+$/.test(upiId)) {
      alert("Please enter a valid UPI ID.");
      return false;
    }
  }

  return true;
}

// Update payment method fields visibility
function updatePaymentFields() {
  const method = document.querySelector('input[name="paymentMethod"]:checked').value;
  if (cardFields) cardFields.classList.toggle("hidden", method !== "Card");
  if (upiFields) upiFields.classList.toggle("hidden", method !== "UPI");
}

// Handle checkout form submission
checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!state.cart.length) {
    alert("Your cart is empty.");
    return;
  }

  const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
  if (!validatePayment(paymentMethod)) return;

  const summary = getSummary();
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();

  const newOrder = {
    id: Date.now(),
    date: new Date().toLocaleString(),
    name,
    phone,
    address,
    items: getCartDetailed(),
    total: summary.total,
    method: paymentMethod
  };
  state.orders.push(newOrder);

  successText.textContent = `${name}, your order of ${formatINR(summary.total)} has been placed successfully using ${paymentMethod}.`;
  state.cart = [];
  state.coupon = null;
  saveState();
  renderCart();
  checkoutModal.classList.add("hidden");
  closeCart();
  successModal.classList.remove("hidden");
  checkoutForm.reset();
  updatePaymentFields();
});

// Event Listeners
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (!state.cart.length) {
      alert("Your cart is empty.");
      return;
    }
    const summary = getSummary();
    checkoutTotal.textContent = formatINR(summary.total);
    checkoutModal.classList.remove("hidden");
  });
}

if (closeCheckoutBtn) {
  closeCheckoutBtn.addEventListener("click", () => checkoutModal.classList.add("hidden"));
}

if (continueShoppingBtn) {
  continueShoppingBtn.addEventListener("click", () => successModal.classList.add("hidden"));
}

if (paymentRadios) {
  paymentRadios.forEach(radio => radio.addEventListener("change", updatePaymentFields));
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { validatePayment, updatePaymentFields };
}