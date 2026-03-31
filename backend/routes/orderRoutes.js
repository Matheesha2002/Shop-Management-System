const express = require("express");
const router = express.Router();
const db = require("../db");

// Create order
router.post("/", (req, res) => {
  const { customerName, address, phone, items, totalAmount } = req.body;

  if (!customerName || !address || !phone || !items || items.length === 0) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const orderSql = `
    INSERT INTO orders (customer_name, address, phone, total_amount)
    VALUES (?, ?, ?, ?)
  `;

  db.query(orderSql, [customerName, address, phone, totalAmount], (err, orderResult) => {
    if (err) return res.status(500).json({ error: err.message });

    const orderId = orderResult.insertId;

    const itemValues = items.map((item) => [
      orderId,
      item.id,
      item.quantity,
      item.price
    ]);

    const itemSql = `
      INSERT INTO order_items (order_id, product_id, quantity, price)
      VALUES ?
    `;

    db.query(itemSql, [itemValues], (itemErr) => {
      if (itemErr) return res.status(500).json({ error: itemErr.message });

      res.status(201).json({
        message: "Order created successfully",
        orderId
      });
    });
  });
});

// Get all orders
router.get("/", (req, res) => {
  db.query("SELECT * FROM orders ORDER BY created_at DESC", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

module.exports = router;