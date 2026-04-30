// ============================================
// ADMIN PANEL FUNCTIONALITY
// ============================================

// DOM Elements
const adminHeartTrigger = document.getElementById("adminHeartTrigger");
const adminLoginModal = document.getElementById("adminLoginModal");
const closeAdminLoginBtn = document.getElementById("closeAdminLoginBtn");
const adminLoginForm = document.getElementById("adminLoginForm");

const adminOrdersModal = document.getElementById("adminOrdersModal");
const closeAdminOrdersBtn = document.getElementById("closeAdminOrdersBtn");
const adminOrdersTabBtn = document.getElementById("adminOrdersTabBtn");
const adminContactsTabBtn = document.getElementById("adminContactsTabBtn");
const adminSqlTabBtn = document.getElementById("adminSqlTabBtn");
const adminPanelList = document.getElementById("adminPanelList");

let adminCurrentView = "orders";

// Open admin login modal
if (adminHeartTrigger) {
  adminHeartTrigger.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    adminLoginModal.classList.remove("hidden");
  });
}

// Close admin login modal
if (closeAdminLoginBtn) {
  closeAdminLoginBtn.addEventListener("click", () => {
    adminLoginModal.classList.add("hidden");
  });
}

// Handle admin login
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

// Switch to orders view
if (adminOrdersTabBtn) {
  adminOrdersTabBtn.addEventListener("click", () => {
    adminCurrentView = "orders";
    renderAdminPanel();
  });
}

// Switch to contacts view
if (adminContactsTabBtn) {
  adminContactsTabBtn.addEventListener("click", () => {
    adminCurrentView = "contacts";
    renderAdminPanel();
  });
}
if (adminSqlTabBtn) {
  adminSqlTabBtn.addEventListener("click", () => {
    adminCurrentView = "sql";
    renderAdminPanel();
  });
}

// Close admin panel
if (closeAdminOrdersBtn) {
  closeAdminOrdersBtn.addEventListener("click", () => {
    adminOrdersModal.classList.add("hidden");
  });
}

// Render admin panel content
function renderAdminPanel() {
  const isOrders = adminCurrentView === "orders";
  const isContacts = adminCurrentView === "contacts";
  const isSql = adminCurrentView === "sql";

  adminOrdersTabBtn.classList.toggle("active", isOrders);
  adminContactsTabBtn.classList.toggle("active", isContacts);
  adminSqlTabBtn.classList.toggle("active", isSql);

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

  // Contacts view
  if (adminCurrentView === "contacts") {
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
    return;
  }

  // Database Table View
  if (adminCurrentView === "sql") {
    const ordersTable = state.orders.length === 0 ? "<p>No orders in database.</p>" : `
      <div style="overflow-x: auto; margin-bottom: 25px;">
        <h5 style="color: #fff; margin-bottom: 10px;">Orders Table (SQL)</h5>
        <table class="db-table" style="width: 100%; border-collapse: collapse; color: #ccc; font-size: 0.85rem;">
          <thead>
            <tr style="background: #333; color: #fff; text-align: left;">
              <th style="padding: 10px; border: 1px solid #444;">ID</th>
              <th style="padding: 10px; border: 1px solid #444;">Date</th>
              <th style="padding: 10px; border: 1px solid #444;">Name</th>
              <th style="padding: 10px; border: 1px solid #444;">Address</th>
              <th style="padding: 10px; border: 1px solid #444;">Total</th>
              <th style="padding: 10px; border: 1px solid #444;">Method</th>
            </tr>
          </thead>
          <tbody>
            ${state.orders.map(o => `
              <tr>
                <td style="padding: 10px; border: 1px solid #444;">${o.id}</td>
                <td style="padding: 10px; border: 1px solid #444;">${o.date}</td>
                <td style="padding: 10px; border: 1px solid #444;">${o.name}</td>
                <td style="padding: 10px; border: 1px solid #444;">${o.address}</td>
                <td style="padding: 10px; border: 1px solid #444;">${formatINR(o.total)}</td>
                <td style="padding: 10px; border: 1px solid #444;">${o.method}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    const contactsTable = state.contacts.length === 0 ? "<p>No contacts in database.</p>" : `
      <div style="overflow-x: auto;">
        <h5 style="color: #fff; margin-bottom: 10px;">Contacts Table (SQL)</h5>
        <table class="db-table" style="width: 100%; border-collapse: collapse; color: #ccc; font-size: 0.85rem;">
          <thead>
            <tr style="background: #333; color: #fff; text-align: left;">
              <th style="padding: 10px; border: 1px solid #444;">Date</th>
              <th style="padding: 10px; border: 1px solid #444;">Name</th>
              <th style="padding: 10px; border: 1px solid #444;">Email</th>
              <th style="padding: 10px; border: 1px solid #444;">Message</th>
            </tr>
          </thead>
          <tbody>
            ${state.contacts.map(c => `
              <tr>
                <td style="padding: 10px; border: 1px solid #444;">${c.date}</td>
                <td style="padding: 10px; border: 1px solid #444;">${c.name}</td>
                <td style="padding: 10px; border: 1px solid #444;">${c.email}</td>
                <td style="padding: 10px; border: 1px solid #444;">${c.message}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    adminPanelList.innerHTML = `
      <div class="sql-container" style="background: #1a1a1a; padding: 20px; border-radius: 12px; border: 1px solid #333;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
          <h4 style="color: #fff; margin: 0;">Database View</h4>
          <button id="downloadSqlBtn" class="btn btn-primary btn-sm">Download SQL File</button>
        </div>
        ${ordersTable}
        ${contactsTable}
      </div>
    `;

    document.getElementById("downloadSqlBtn").addEventListener("click", downloadSQL);
  }
}

// Generate SQL Script
function generateSQL() {
  let sql = `-- FoodMart Database Export\n`;
  sql += `-- Generated on: ${new Date().toLocaleString()}\n\n`;

  // Create Tables
  sql += `-- ------------------------------------------------------\n`;
  sql += `-- Table structure for orders\n`;
  sql += `-- ------------------------------------------------------\n`;
  sql += `CREATE TABLE IF NOT EXISTS \`orders\` (\n`;
  sql += `  \`id\` bigint(20) NOT NULL,\n`;
  sql += `  \`order_date\` varchar(50) DEFAULT NULL,\n`;
  sql += `  \`customer_name\` varchar(100) DEFAULT NULL,\n`;
  sql += `  \`phone\` varchar(20) DEFAULT NULL,\n`;
  sql += `  \`address\` text DEFAULT NULL,\n`;
  sql += `  \`total_amount\` double DEFAULT NULL,\n`;
  sql += `  \`payment_method\` varchar(50) DEFAULT NULL,\n`;
  sql += `  PRIMARY KEY (\`id\`)\n`;
  sql += `) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;\n\n`;

  // Insert Orders
  if (state.orders.length > 0) {
    sql += `-- Dumping data for table orders\n`;
    state.orders.forEach(o => {
      const escapedName = o.name.replace(/'/g, "''");
      const escapedAddress = o.address.replace(/'/g, "''");
      sql += `INSERT INTO \`orders\` VALUES (${o.id}, '${o.date}', '${escapedName}', '${o.phone}', '${escapedAddress}', ${o.total}, '${o.method}');\n`;
    });
    sql += `\n`;
  }

  sql += `-- ------------------------------------------------------\n`;
  sql += `-- Table structure for contacts\n`;
  sql += `-- ------------------------------------------------------\n`;
  sql += `CREATE TABLE IF NOT EXISTS \`contacts\` (\n`;
  sql += `  \`id\` int(11) NOT NULL AUTO_INCREMENT,\n`;
  sql += `  \`contact_date\` varchar(50) DEFAULT NULL,\n`;
  sql += `  \`name\` varchar(100) DEFAULT NULL,\n`;
  sql += `  \`email\` varchar(100) DEFAULT NULL,\n`;
  sql += `  \`phone\` varchar(20) DEFAULT NULL,\n`;
  sql += `  \`message\` text DEFAULT NULL,\n`;
  sql += `  PRIMARY KEY (\`id\`)\n`;
  sql += `) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;\n\n`;

  // Insert Contacts
  if (state.contacts.length > 0) {
    sql += `-- Dumping data for table contacts\n`;
    state.contacts.forEach((c, idx) => {
      const escapedName = c.name.replace(/'/g, "''");
      const escapedMsg = c.message.replace(/'/g, "''");
      sql += `INSERT INTO \`contacts\` (\`contact_date\`, \`name\`, \`email\`, \`phone\`, \`message\`) VALUES ('${c.date}', '${escapedName}', '${c.email}', '${c.phone}', '${escapedMsg}');\n`;
    });
  }

  return sql;
}

// Download SQL as file
function downloadSQL() {
  const sqlContent = generateSQL();
  const blob = new Blob([sqlContent], { type: "text/sql" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `foodmart_db_export_${Date.now()}.sql`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { renderAdminPanel };
}