const express = require("express");
const router = express.Router();
const db = require("../db");
const auth = require("../middleware/auth");

/* ===== PUBLIC (Chatbot uses this) ===== */

// Get all FAQs
router.get("/", (req, res) => {
  db.query("SELECT * FROM faqs ORDER BY id DESC", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

/* ===== ADMIN ===== */

// Add FAQ
router.post("/", auth, (req, res) => {
  const { question, answer } = req.body;

  db.query(
    "INSERT INTO faqs (question, answer) VALUES (?, ?)",
    [question, answer],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "FAQ added successfully" });
    }
  );
});

// Delete FAQ
router.delete("/:id", auth, (req, res) => {
  db.query(
    "DELETE FROM faqs WHERE id = ?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "FAQ deleted successfully" });
    }
  );
});

module.exports = router;
