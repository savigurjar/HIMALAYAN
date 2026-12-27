const express = require("express");
const User = require("../models/user");
const Application = require("../models/application");
const GalleryPhoto = require("../models/galleryPhoto");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();
router.use(adminMiddleware);

router.get("/stats", async (req, res) => {
    try {
        const [users, admins, applications, photos] = await Promise.all([
            User.countDocuments(),
            User.countDocuments({ role: "admin" }),
            Application.countDocuments(),
            GalleryPhoto.countDocuments(),
        ]);
        res.json({ users, admins, applications, photos });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// admins cannot change or delete their own account here, so one admin always remains
const notSelf = (req, res, next) =>
    req.params.id === String(req.result._id)
        ? res.status(400).json({ message: "You cannot do this to your own account" })
        : next();

router.patch("/users/:id/role", notSelf, async (req, res) => {
    try {
        const role = req.body?.role;
        if (!["user", "coach", "admin"].includes(role)) throw new Error("Invalid role");

        const user = await User.findByIdAndUpdate(req.params.id, { $set: { role } }, { new: true });
        if (!user) return res.status(404).json({ message: "User not found" });
        res.json({ message: "Role updated" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete("/users/:id", notSelf, async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) return res.status(404).json({ message: "User not found" });
        res.json({ message: "User deleted" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete("/applications/:id", async (req, res) => {
    try {
        const application = await Application.findByIdAndDelete(req.params.id);
        if (!application) return res.status(404).json({ message: "Application not found" });
        res.json({ message: "Application deleted" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
