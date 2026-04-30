// ============================================
// CONTACT FORM
// ============================================

// DOM Elements
const contactForm = document.getElementById("contactForm");

// Handle contact form submission
if (contactForm) {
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
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {};
}