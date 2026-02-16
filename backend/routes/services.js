const express = require("express");
const router = express.Router();
const db = require("../db");
const auth = require("../middleware/auth");

/* ================= PUBLIC APIs ================= */

// Get all services (Public)
router.get("/", (req, res) => {
  db.query("SELECT * FROM services ORDER BY id DESC", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// Get service by ID (Public)
router.get("/:id", (req, res) => {
  db.query(
    "SELECT * FROM services WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result[0]);
    }
  );
});

/* ================= ADMIN APIs ================= */

// Add service (Admin)
router.post("/", auth, (req, res) => {
  const { title, short_description, full_description } = req.body;

  db.query(
    "INSERT INTO services (title, short_description, full_description) VALUES (?,?,?)",
    [title, short_description, full_description],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Service added successfully" });
    }
  );
});

// Delete service (Admin)
router.delete("/:id", auth, (req, res) => {
  db.query(
    "DELETE FROM services WHERE id = ?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Service deleted successfully" });
    }
  );
});
// Update service (Admin)
router.put("/:id", auth, (req, res) => {
  const { title, short_description, full_description } = req.body;

  db.query(
    "UPDATE services SET title=?, short_description=?, full_description=? WHERE id=?",
    [title, short_description, full_description, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Service updated successfully" });
    }
  );
});


module.exports = router;
