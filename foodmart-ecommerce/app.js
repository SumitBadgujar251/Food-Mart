// ============================================
// FOODMART ECOMMERCE - MAIN ENTRY POINT
// ============================================

// This file loads all modular JS files
// For production, use a bundler like webpack or include files in order

// Initialize the application
function initApp() {
  // Render initial data
  renderProducts();
  renderCart();
  updatePaymentFields();
  
  // Restore coupon if applied
  if (state.coupon) {
    const couponInput = document.getElementById("couponInput");
    const couponMessage = document.getElementById("couponMessage");
    if (couponInput) couponInput.value = state.coupon;
    if (couponMessage) couponMessage.textContent = `Applied coupon: ${state.coupon}`;
  }
}

// Run app initialization when DOM is ready
document.addEventListener("DOMContentLoaded", initApp);

// ============================================
// Note: Include these scripts in index.html in order:
// <script src="js/data.js"></script>
// <script src="js/state.js"></script>
// <script src="js/cart.js"></script>
// <script src="js/products.js"></script>
// <script src="js/checkout.js"></script>
// <script src="js/contact.js"></script>
// <script src="js/admin.js"></script>
// <script src="js/app.js"></script>
// ============================================
  totalPagesSpan.textContent = totalPages;

  // Update navigation buttons
  prevProductsBtn.disabled = currentPage === 1;
  nextProductsBtn.disabled = currentPage === totalPages || totalPages === 0;

  productGrid.innerHTML = currentProducts.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-body">
        <div class="product-meta">
          <div>
            <h4>${product.name}</h4>
            <span class="category-chip">${product.category}</span>
          </div>
          <span class="rating">⭐ ${product.rating}</span>
        </div>
        <p>${product.description}</p>
        <div class="product-footer">
          <strong class="product-price">${formatINR(product.price)}</strong>
          <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join("");

  if (!filtered.length) {
    productGrid.innerHTML = `<div class="empty-state">No products found for your search.</div>`;
  }
}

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
  checkoutTotal.textContent = formatINR(summary.total);
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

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

function updatePaymentFields() {
  const method = document.querySelector('input[name="paymentMethod"]:checked').value;
  cardFields.classList.toggle("hidden", method !== "Card");
  upiFields.classList.toggle("hidden", method !== "UPI");
}

cartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
applyCouponBtn.addEventListener("click", applyCoupon);
checkoutBtn.addEventListener("click", () => {
  if (!state.cart.length) {
    alert("Your cart is empty.");
    return;
  }
  checkoutModal.classList.remove("hidden");
});
closeCheckoutBtn.addEventListener("click", () => checkoutModal.classList.add("hidden"));
continueShoppingBtn.addEventListener("click", () => successModal.classList.add("hidden"));

paymentRadios.forEach(radio => radio.addEventListener("change", updatePaymentFields));
searchInput.addEventListener("input", () => {
  currentPage = 1;
  renderProducts();
});
categoryFilter.addEventListener("change", () => {
  currentPage = 1;
  renderProducts();
});

prevProductsBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderProducts();
  }
});

nextProductsBtn.addEventListener("click", () => {
  const term = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const filtered = products.filter(product => {
    const matchTerm = product.name.toLowerCase().includes(term) || product.description.toLowerCase().includes(term);
    const matchCategory = category === "all" || product.category === category;
    return matchTerm && matchCategory;
  });
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  
  if (currentPage < totalPages) {
    currentPage++;
    renderProducts();
  }
});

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

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = contactForm.querySelector('input[type="text"]').value.trim();
  const email = contactForm.querySelector('input[type="email"]').value.trim();
  const phone = contactForm.querySelector('input[type="tel"]').value.trim();
  const message = contactForm.querySelector('textarea').value.trim();

  if (!name || !email || !phone || !message) {
    alert("Please complete all fields before sending.");
    return;
  }

  state.contacts.push({
    id: Date.now(),
    date: new Date().toLocaleString(),
    name,
    email,
    phone,
    message
  });

  saveState();
  alert("Message sent successfully.");
  contactForm.reset();
});

window.addToCart = addToCart;
window.updateQty = updateQty;
window.removeFromCart = removeFromCart;

renderProducts();
renderCart();
updatePaymentFields();
if (state.coupon) {
  couponInput.value = state.coupon;
  couponMessage.textContent = `Applied coupon: ${state.coupon}`;
}

// Admin Logic
const adminHeartTrigger = document.getElementById("adminHeartTrigger");
const adminLoginModal = document.getElementById("adminLoginModal");
const closeAdminLoginBtn = document.getElementById("closeAdminLoginBtn");
const adminLoginForm = document.getElementById("adminLoginForm");

const adminOrdersModal = document.getElementById("adminOrdersModal");
const closeAdminOrdersBtn = document.getElementById("closeAdminOrdersBtn");
const adminOrdersTabBtn = document.getElementById("adminOrdersTabBtn");
const adminContactsTabBtn = document.getElementById("adminContactsTabBtn");
const adminPanelList = document.getElementById("adminPanelList");
let adminCurrentView = "orders";

if (adminHeartTrigger) {
  adminHeartTrigger.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    adminLoginModal.classList.remove("hidden");
  });
}

if (closeAdminLoginBtn) {
  closeAdminLoginBtn.addEventListener("click", () => {
    adminLoginModal.classList.add("hidden");
  });
}

if (adminLoginForm) {
  adminLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = document.getElementById("adminUsername").value.trim();
    const p = document.getElementById("adminPassword").value.trim();
    
    if (u === "Food_Mart" && p === "Foodmart@123") {
      adminLoginModal.classList.add("hidden");
      adminLoginForm.reset();
      adminCurrentView = "orders";
      renderAdminPanel();
      adminOrdersModal.classList.remove("hidden");
    } else {
      alert("Invalid admin credentials");
    }
  });
}

if (adminOrdersTabBtn) {
  adminOrdersTabBtn.addEventListener("click", () => {
    adminCurrentView = "orders";
    renderAdminPanel();
  });
}

if (adminContactsTabBtn) {
  adminContactsTabBtn.addEventListener("click", () => {
    adminCurrentView = "contacts";
    renderAdminPanel();
  });
}

if (closeAdminOrdersBtn) {
  closeAdminOrdersBtn.addEventListener("click", () => {
    adminOrdersModal.classList.add("hidden");
  });
}

function renderAdminPanel() {
  const isOrders = adminCurrentView === "orders";
  adminOrdersTabBtn.classList.toggle("active", isOrders);
  adminContactsTabBtn.classList.toggle("active", !isOrders);

  if (isOrders) {
    if (state.orders.length === 0) {
      adminPanelList.innerHTML = "<p style='color: var(--muted); text-align: center; padding: 20px;'>No orders yet.</p>";
      return;
    }

    adminPanelList.innerHTML = state.orders.slice().reverse().map(order => `
      <div class="admin-card">
        <h4>Order #${order.id} <span class="admin-meta">${order.date}</span></h4>
        <p><strong>Customer:</strong> ${order.name} | ${order.phone}</p>
        <p><strong>Address:</strong> ${order.address}</p>
        <p><strong>Method:</strong> ${order.method}</p>
        <p><strong>Items:</strong> ${order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}</p>
        <p class="admin-total">Total: ${formatINR(order.total)}</p>
      </div>
    `).join('');
    return;
  }

  if (state.contacts.length === 0) {
    adminPanelList.innerHTML = "<p style='color: var(--muted); text-align: center; padding: 20px;'>No contact submissions yet.</p>";
    return;
  }

  adminPanelList.innerHTML = state.contacts.slice().reverse().map(contact => `
    <div class="admin-card">
      <h4><span class="admin-meta">${contact.date}</span></h4>
      <p><strong>Name:</strong> ${contact.name}</p>
      <p><strong>Email:</strong> ${contact.email}</p>
      <p><strong>Phone:</strong> ${contact.phone}</p>
      <p><strong>Message:</strong> ${contact.message}</p>
    </div>
  `).join('');
}
