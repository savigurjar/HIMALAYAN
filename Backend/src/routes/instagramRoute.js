const express = require("express");
const redisClient = require("../config/redis");

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const cached = await redisClient.get("behold:posts:v2");
        if (cached) return res.json({ posts: JSON.parse(cached) });

        if (!process.env.BEHOLD_FEED_URL) throw new Error("BEHOLD_FEED_URL is not set");

        const response = await fetch(process.env.BEHOLD_FEED_URL, { signal: AbortSignal.timeout(10000) });
        if (!response.ok) throw new Error(`Behold returned ${response.status}`);
        const data = await response.json();

        const posts = (data.posts || []).map((p) => ({
            id: p.id,
            image: p.sizes?.medium?.mediaUrl || p.thumbnailUrl || p.mediaUrl,
            isVideo: p.mediaType === "VIDEO",
            // null when Instagram withholds the file (for example, licensed music)
            video: p.mediaType === "VIDEO" ? p.mediaUrl || null : null,
            link: p.permalink,
            caption: p.prunedCaption || "",
        }));

        await redisClient.set("behold:posts:v2", JSON.stringify(posts), { EX: 3 * 60 * 60 });
        res.json({ posts });
    } catch (err) {
        console.log("Instagram feed error:", err.message);
        res.status(502).json({ message: "Could not load Instagram posts" });
    }
});

module.exports = router;
