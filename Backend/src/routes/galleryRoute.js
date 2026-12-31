const express = require("express");
const crypto = require("crypto");
const GalleryPhoto = require("../models/galleryPhoto");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();
const FOLDER = "hfck-gallery";
const FORMATS = "jpg,png,webp,heic";
const VIDEO_FORMATS = "mp4,mov,webm";
// MP4 (H.264) plays on all phones and browsers; prepared right after upload
const VIDEO_STYLE = "c_limit,w_1280,q_auto,vc_h264";

const config = () => {
    const { CLOUDINARY_CLOUD_NAME: cloudName, CLOUDINARY_API_KEY: apiKey, CLOUDINARY_API_SECRET: secret } = process.env;
    if (!cloudName || !apiKey || !secret) throw new Error("Cloudinary variables are not set");
    return { cloudName, apiKey, secret };
};

// Cloudinary signature: parameters in alphabetical order, followed by the API secret
const sign = (params, secret) => {
    const text = Object.keys(params).sort().map((key) => `${key}=${params[key]}`).join("&");
    return crypto.createHash("sha1").update(text + secret).digest("hex");
};

router.get("/", async (req, res) => {
    try {
        const photos = await GalleryPhoto.find().sort({ createdAt: -1 }).limit(100);
        res.json({ photos });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// lets a logged-in admin upload straight to Cloudinary; the secret stays on the server
router.post("/sign", adminMiddleware, (req, res) => {
    try {
        const { cloudName, apiKey, secret } = config();
        const video = req.body?.type === "video";
        const params = {
            allowed_formats: video ? VIDEO_FORMATS : FORMATS,
            folder: FOLDER,
            timestamp: Math.floor(Date.now() / 1000),
            ...(video && { eager: `${VIDEO_STYLE}/mp4`, eager_async: true }),
        };
        res.json({ cloudName, fields: { ...params, api_key: apiKey, signature: sign(params, secret) } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post("/", adminMiddleware, async (req, res) => {
    try {
        const { cloudName, secret } = config();
        const { publicId, version, signature, caption = "", type = "image" } = req.body || {};
        if (typeof publicId !== "string" || typeof caption !== "string" || !Number.isInteger(version) || !["image", "video"].includes(type))
            throw new Error("Invalid upload details");

        // proves the file really was uploaded to our Cloudinary account
        if (signature !== sign({ public_id: publicId, version }, secret)) throw new Error("Upload could not be verified");

        const base = `https://res.cloudinary.com/${cloudName}/${type}/upload`;
        const file = `v${version}/${encodeURI(publicId)}`;
        const url = type === "video"
            ? `${base}/${VIDEO_STYLE}/${file}.mp4`
            : `${base}/f_auto,q_auto,c_limit,w_1200/${file}`;
        const poster = type === "video" ? `${base}/so_0,c_limit,w_1200/${file}.jpg` : undefined;
        const photo = await GalleryPhoto.create({ url, publicId, caption, type, poster });
        res.status(201).json({ photo });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete("/:id", adminMiddleware, async (req, res) => {
    try {
        const { cloudName, apiKey, secret } = config();
        const photo = await GalleryPhoto.findById(req.params.id);
        if (!photo) return res.status(404).json({ message: "File not found" });

        const params = { invalidate: true, public_id: photo.publicId, timestamp: Math.floor(Date.now() / 1000) };
        const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/${photo.type}/destroy`, {
            method: "POST",
            body: new URLSearchParams({ ...params, api_key: apiKey, signature: sign(params, secret) }),
            signal: AbortSignal.timeout(10000),
        });
        const data = await response.json();
        if (!response.ok || !["ok", "not found"].includes(data.result))
            throw new Error(data.error?.message || "Cloudinary could not delete the file");

        await photo.deleteOne();
        res.json({ message: "File deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
