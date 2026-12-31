const mongoose = require("mongoose");

const galleryPhotoSchema = new mongoose.Schema({
    url: { type: String, required: true },
    type: { type: String, enum: ["image", "video"], default: "image" },
    poster: { type: String },   // still picture shown before a video plays
    publicId: { type: String, required: true, unique: true },
    caption: { type: String, trim: true, maxLength: 120 },
}, { timestamps: true });

module.exports = mongoose.model("galleryPhoto", galleryPhotoSchema);
