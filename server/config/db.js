const mysql = require("mysql2");
require("dotenv").config();

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "pos_db",
});

db.connect((err) => {
  if (err) {
    console.error("Error connecting to Database:", err);
    return;
  }
  console.log("Connected to Database");

  initTables();
});

function initTables() {
  const createProductsTable = `
    CREATE TABLE IF NOT EXISTS products (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      price DECIMAL(10, 2) NOT NULL,
      image_url VARCHAR(255)
    )
  `;

  const createCartTable = `
    CREATE TABLE IF NOT EXISTS cart (
      product_id INT PRIMARY KEY,
      quantity INT DEFAULT 1,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
    )
  `;

  const createInvoicesTable = `
    CREATE TABLE IF NOT EXISTS invoices (
      id INT AUTO_INCREMENT PRIMARY KEY,
      total_amount DECIMAL(10, 2) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  const createInvoiceItemsTable = `
    CREATE TABLE IF NOT EXISTS invoice_items (
      id INT AUTO_INCREMENT PRIMARY KEY,
      invoice_id INT NOT NULL,
      product_id INT NOT NULL,
      product_name VARCHAR(255) NOT NULL,
      quantity INT NOT NULL,
      price DECIMAL(10, 2) NOT NULL,
      subtotal DECIMAL(10, 2) NOT NULL,
      FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON DELETE CASCADE,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
    )
  `;

  db.query(createProductsTable, (err) => {
    if (err) console.error("Error creating products table:", err);
  });

  db.query(createCartTable, (err) => {
    if (err) console.error("Error creating cart table:", err);
  });

  db.query(createInvoicesTable, (err) => {
    if (err) console.error("Error creating invoices table:", err);
    else {
      db.query(createInvoiceItemsTable, (err) => {
        if (err) console.error("Error creating invoice_items table:", err);
      });
    }
  });
}

module.exports = db;
