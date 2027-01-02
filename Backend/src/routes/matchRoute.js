const express = require("express");
const Match = require("../models/match");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();
const FIELDS = ["competition", "opponent", "date", "venue", "score", "aiffLink", "opponentLogo"];
const pick = (body = {}) => Object.fromEntries(FIELDS.filter((k) => body[k] !== undefined).map((k) => [k, body[k]]));

// everyone can see matches
router.get("/", async (req, res) => {
    try {
        const matches = await Match.find().sort({ date: 1 }).limit(200);
        res.json({ matches });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// only admins can add, change or delete
router.post("/", adminMiddleware, async (req, res) => {
    try {
        const match = await Match.create(pick(req.body));
        res.status(201).json({ match });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.patch("/:id", adminMiddleware, async (req, res) => {
    try {
        const match = await Match.findByIdAndUpdate(req.params.id, { $set: pick(req.body) }, { new: true, runValidators: true });
        if (!match) return res.status(404).json({ message: "Match not found" });
        res.json({ match });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete("/:id", adminMiddleware, async (req, res) => {
    try {
        const match = await Match.findByIdAndDelete(req.params.id);
        if (!match) return res.status(404).json({ message: "Match not found" });
        res.json({ message: "Match deleted" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;