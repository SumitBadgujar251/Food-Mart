// ============================================
// PRODUCTS & FILTERING
// ============================================

// DOM Elements
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

// Pagination variables
let currentPage = 1;
const itemsPerPage = 8;
const prevProductsBtn = document.getElementById("prevProducts");
const nextProductsBtn = document.getElementById("nextProducts");
const currentPageSpan = document.getElementById("currentPage");
const totalPagesSpan = document.getElementById("totalPages");

// Render products with filtering and pagination
function renderProducts() {
  const term = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;

  const filtered = products.filter(product => {
    const matchTerm = product.name.toLowerCase().includes(term) || product.description.toLowerCase().includes(term);
    const matchCategory = category === "all" || product.category === category;
    return matchTerm && matchCategory;
  });

  // Calculate pagination
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = filtered.slice(startIndex, endIndex);

  // Update page indicators
  currentPageSpan.textContent = currentPage;
  totalPagesSpan.textContent = totalPages;

  // Update navigation buttons
  prevProductsBtn.disabled = currentPage === 1;
  nextProductsBtn.disabled = currentPage === totalPages || totalPages === 0;

  // Render product cards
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

// Event Listeners
if (searchInput) {
  searchInput.addEventListener("input", () => {
    currentPage = 1;
    renderProducts();
  });
}

if (categoryFilter) {
  categoryFilter.addEventListener("change", () => {
    currentPage = 1;
    renderProducts();
  });
}

if (prevProductsBtn) {
  prevProductsBtn.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      renderProducts();
    }
  });
}

if (nextProductsBtn) {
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
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { renderProducts, currentPage };
}