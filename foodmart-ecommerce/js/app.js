// ============================================
// FOODMART ECOMMERCE - MAIN ENTRY POINT
// ============================================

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