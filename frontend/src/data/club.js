// Everything shown on the homepage lives here. Replace the [placeholders].
export const club = {
  name: "Himalayan FC Kinnaur",
  tagline: "Rise Higher",
  intro: "[Two lines about your club: where you play and what you stand for.]",
  about: "[Your club's story: when it started, who it trains and what you want to achieve.]",
  values: ["Discipline", "Teamwork", "Excellence"],
  email: "[your email]",
  phone: "[your phone number]",
  address: "[your ground or office address]",
  instagram: "", // full link, e.g. https://www.instagram.com/yourclub
  youtube: "",
  facebook: "",   // full link to your channel
  videos: [],    // YouTube video IDs, e.g. ["abc123XYZ00"]
  logo: "/club-logo.jpg", // e.g. "/logo.png" (file in frontend/public)
  whatsapp: "", // number with country code, digits only, e.g. "919812345678"
  teamPhoto: "",   // e.g. "/team.jpg" (files go in frontend/public)
  playerPhoto: "", // player shown in the About section
  partners: ["[Partner 1]", "[Partner 2]", "[Partner 3]"],
};

// Shown on the Jersey, Membership and Registration pages
export const jerseys = [
  { name: "Home jersey", price: "[Price]", image: "" }, // image: e.g. "/jersey-home.jpg" (file in frontend/public)
  { name: "Away jersey", price: "[Price]", image: "" },
  { name: "Training jersey", price: "[Price]", image: "" },
];

export const plans = [
  { name: "Supporter", price: "[Price]", perks: ["[Benefit 1]", "[Benefit 2]"] },
  { name: "Member", price: "[Price]", perks: ["[Benefit 1]", "[Benefit 2]", "[Benefit 3]"] },
];

export const roles = ["Player trial", "Matchday volunteer", "Press accreditation", "Coach"];

export const news = [
  { date: "[Date]", title: "[Main news headline]", text: "[Full story]", image: "" },
  { date: "[Date]", title: "[Second headline]", text: "[Full story]", image: "" },
  { date: "[Date]", title: "[Third headline]", text: "[Full story]", image: "" },
];

// position must be one of: Forwards, Midfielders, Defenders, Goalkeepers
export const players = [
  { name: "[Player name]", number: "9", position: "Forwards", image: "" },
  { name: "[Player name]", number: "8", position: "Midfielders", image: "" },
  { name: "[Player name]", number: "4", position: "Defenders", image: "" },
  { name: "[Player name]", number: "1", position: "Goalkeepers", image: "" },
];

export const gallery = [
  { image: "", caption: "[Photo caption]" },
  { image: "", caption: "[Photo caption]" },
  { image: "", caption: "[Photo caption]" },
];

// opponentLogo is optional, e.g. "/punjab.png" (file in frontend/public)
// date format: "2027-01-10T16:00". Add score (e.g. "2-1") once a match is played.
export const matches = [
  { date: "", opponent: "[Opponent 1]", venue: "[Venue]", competition: "[Competition]", score: "", opponentLogo: "" },
  { date: "", opponent: "[Opponent 2]", venue: "[Venue]", competition: "[Competition]", score: "", opponentLogo: "" },
  { date: "", opponent: "[Opponent 3]", venue: "[Venue]", competition: "[Competition]", score: "", opponentLogo: "" },
];
