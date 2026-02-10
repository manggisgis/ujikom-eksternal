const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/", (req, res) => {
  const sql = `
    SELECT c.quantity, p.* 
    FROM cart c 
    JOIN products p ON c.product_id = p.id
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

router.post("/", (req, res) => {
  const { product_id, quantity } = req.body;
  const checkSql = "SELECT * FROM cart WHERE product_id = ?";

  db.query(checkSql, [product_id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    if (results.length > 0) {
      const newQuantity = results[0].quantity + (quantity || 1);
      const updateSql = "UPDATE cart SET quantity = ? WHERE product_id = ?";
      db.query(updateSql, [newQuantity, product_id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({
          message: "Cart updated",
          product_id,
          quantity: newQuantity,
        });
      });
    } else {
      const insertSql = "INSERT INTO cart (product_id, quantity) VALUES (?, ?)";
      db.query(insertSql, [product_id, quantity || 1], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({
          message: "Item added to cart",
          product_id,
          quantity: quantity || 1,
        });
      });
    }
  });
});

router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;

  if (quantity <= 0) {
    const deleteSql = "DELETE FROM cart WHERE product_id = ?";
    db.query(deleteSql, [id], (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Item removed", product_id: id });
    });
  } else {
    const sql = "UPDATE cart SET quantity = ? WHERE product_id = ?";
    db.query(sql, [quantity, id], (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Quantity updated", product_id: id, quantity });
    });
  }
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM cart WHERE product_id = ?";
  db.query(sql, [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Item removed", product_id: id });
  });
});

module.exports = router;
