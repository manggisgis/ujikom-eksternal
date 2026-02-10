const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/", (req, res) => {
  const sql = `
    SELECT i.*, 
           ii.id as item_id, ii.product_name, ii.quantity as item_quantity, ii.price as item_price
    FROM invoices i
    LEFT JOIN invoice_items ii ON i.id = ii.invoice_id
    ORDER BY i.created_at DESC
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    const invoicesMap = {};
    results.forEach((row) => {
      if (!invoicesMap[row.id]) {
        invoicesMap[row.id] = {
          id: row.id,
          total_amount: row.total_amount,
          created_at: row.created_at,
          items: [],
        };
      }
      if (row.item_id) {
        invoicesMap[row.id].items.push({
          id: row.item_id,
          name: row.product_name,
          quantity: row.item_quantity,
          price: row.item_price,
        });
      }
    });

    const invoices = Object.values(invoicesMap);
    res.json(invoices);
  });
});

router.post("/checkout", async (req, res) => {
  const { total_amount, items } = req.body;

  if (!total_amount || !items || items.length === 0) {
    return res.status(400).json({ error: "Invalid transaction data" });
  }

  try {
    const createInvoiceSql = "INSERT INTO invoices (total_amount) VALUES (?)";

    db.query(createInvoiceSql, [total_amount], (err, result) => {
      if (err) {
        console.error("Error creating invoice:", err);
        return res.status(500).json({ error: "Failed to create invoice" });
      }

      const invoiceId = result.insertId;

      const itemValues = items.map((item) => [
        invoiceId,
        item.id,
        item.name,
        item.quantity,
        item.price,
        item.price * item.quantity,
      ]);

      const createItemsSql =
        "INSERT INTO invoice_items (invoice_id, product_id, product_name, quantity, price, subtotal) VALUES ?";

      db.query(createItemsSql, [itemValues], (err) => {
        if (err) {
          console.error("Error creating invoice items:", err);
          return res
            .status(500)
            .json({ error: "Failed to create invoice items" });
        }

        db.query("DELETE FROM cart", (clearErr) => {
          if (clearErr) console.error("Error clearing cart:", clearErr);

          res.status(201).json({
            message: "Transaction successful",
            transactionId: invoiceId,
          });
        });
      });
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
