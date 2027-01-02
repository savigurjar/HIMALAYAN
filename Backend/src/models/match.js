const mongoose = require("mongoose");

const matchSchema = new mongoose.Schema({
    competition: { type: String, required: true, trim: true, maxLength: 60 },
    opponent: { type: String, required: true, trim: true, maxLength: 60 },
    date: { type: Date, required: true },
    venue: { type: String, required: true, trim: true, maxLength: 100 },
    score: { type: String, trim: true, match: [/^$|^\d{1,2}-\d{1,2}$/, "Score must look like 2-1"], default: "" },
    opponentLogo: { type: String, trim: true, match: [/^$|^https:\/\//, "Logo link must start with https://"], default: "" },
    aiffLink: { type: String, trim: true, match: [/^$|^https:\/\//, "Link must start with https://"], default: "" },
}, { timestamps: true });

module.exports = mongoose.model("match", matchSchema);