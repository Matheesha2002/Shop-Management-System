const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all products
router.get("/", (req, res) => {
  db.query("SELECT * FROM products ORDER BY id DESC", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Get one product
router.get("/:id", (req, res) => {
  db.query("SELECT * FROM products WHERE id = ?", [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: "Product not found" });
    res.json(results[0]);
  });
});

// Add product
router.post("/", (req, res) => {
  const { name, price, category, image, description, stock } = req.body;

  const sql = `
    INSERT INTO products (name, price, category, image, description, stock)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [name, price, category, image, description, stock], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "Product added", id: result.insertId });
  });
});

// Update product
router.put("/:id", (req, res) => {
  const { name, price, category, image, description, stock } = req.body;

  const sql = `
    UPDATE products
    SET name=?, price=?, category=?, image=?, description=?, stock=?
    WHERE id=?
  `;

  db.query(sql, [name, price, category, image, description, stock, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Product updated" });
  });
});

// Delete product
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM products WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Product deleted" });
  });
});

module.exports = router;