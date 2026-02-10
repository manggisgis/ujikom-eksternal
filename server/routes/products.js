const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/", (req, res) => {
  const sql = "SELECT * FROM products";
  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

router.post("/", (req, res) => {
  const { name, price, image_url } = req.body;
  const sql = "INSERT INTO products (name, price, image_url) VALUES (?, ?, ?)";
  db.query(sql, [name, price, image_url], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ id: result.insertId, name, price, image_url });
  });
});

router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, price, image_url } = req.body;
  const sql =
    "UPDATE products SET name = ?, price = ?, image_url = ? WHERE id = ?";
  db.query(sql, [name, price, image_url, id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ id, name, price, image_url });
  });
});

module.exports = router;
