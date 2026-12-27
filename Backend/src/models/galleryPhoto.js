const mongoose = require("mongoose");

const galleryPhotoSchema = new mongoose.Schema({
    url: { type: String, required: true },
    publicId: { type: String, required: true, unique: true },
    caption: { type: String, trim: true, maxLength: 120 },
}, { timestamps: true });

module.exports = mongoose.model("galleryPhoto", galleryPhotoSchema);
