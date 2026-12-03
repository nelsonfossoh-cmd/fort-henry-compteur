const express = require("express");
const Visit = require("../models/Visit");

const router = express.Router();

// Ajouter des visiteurs à une activité
router.post("/", async (req, res) => {
  try {
    const { activity, count } = req.body;

    if (!activity || typeof activity !== "string" || !activity.trim()) {
      return res.status(400).json({ error: "L'activité est requise." });
    }

    const nombre = count === undefined ? 1 : Number(count);
    if (!Number.isInteger(nombre) || nombre < 1) {
      return res
        .status(400)
        .json({ error: "Le nombre doit être un entier d'au moins 1." });
    }

    const visit = await Visit.create({ activity: activity.trim(), count: nombre });
    res.status(201).json(visit);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Totaux par activité pour une journée (aujourd'hui par défaut)
// Exemple: /api/visits/totals?date=2026-07-04
router.get("/totals", async (req, res) => {
  try {
    const start = req.query.date
      ? new Date(`${req.query.date}T00:00:00`)
      : new Date();
    if (isNaN(start.getTime())) {
      return res.status(400).json({ error: "Date invalide (format AAAA-MM-JJ)." });
    }
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(end.getDate() + 1);

    const rows = await Visit.aggregate([
      { $match: { timestamp: { $gte: start, $lt: end } } },
      { $group: { _id: "$activity", total: { $sum: "$count" } } },
      { $sort: { _id: 1 } },
    ]);

    const totals = rows.map((r) => ({ activity: r._id, total: r.total }));
    const grandTotal = totals.reduce((sum, r) => sum + r.total, 0);

    res.json({ date: start.toISOString().slice(0, 10), totals, grandTotal });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Les 50 dernières entrées
router.get("/", async (req, res) => {
  try {
    const visits = await Visit.find().sort({ timestamp: -1 }).limit(50);
    res.json(visits);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;