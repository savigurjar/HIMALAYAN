// Everything shown on the homepage lives here. Replace the [placeholders].
export const club = {
  name: "Himalayan FC Kinnaur",
  tagline: "Rise Higher",
  intro: "[Two lines about your club: where you play and what you stand for.]",
  about: "[Your club's story: when it started, who it trains and what you want to achieve.]",
  values: ["Discipline", "Teamwork", "Excellence"],
  email: "himalayanfckinnaur@gmail.com",
  phone: "+91 80914 01530",
  address: "[your ground or office address]",
  instagram: "https://www.instagram.com/himalayanfckinnaur/",
  youtube: "", // full link to your channel
  facebook: "https://www.facebook.com/himalayanfckinnaur/",
  videos: [],    // YouTube video IDs, e.g. ["abc123XYZ00"]
  logo: "/logo.png", // e.g. "/logo.png" (file in frontend/public)
  bannerImage: "/banner.jpg",
  bannerImage2: "/banner2.jpeg",
  mainTeamPhoto: "/team.jpeg",
  teamPhoto: "/team.png",
  whatsapp: "918091401530", // number with country code, digits only
  partners: ["[Partner 1]", "[Partner 2]", "[Partner 3]"],
  youtube: "https://youtube.com/@himalayanfckinnaur?si=6Od90qGMm_I85JHD",
twitter: "https://x.com/hfckinnaur",
linkedin: "https://www.linkedin.com/company/himalayan-fc-kinnaur/home/",
tagline: "Building the beautiful game in the mountains.",
playerPhotos: ["/player1.jpeg", "/player2.jpeg", "/player3.jpeg"],
about: "Founded on 14 April 2022 in Reckong Peo, we became the first Himachal club to reach the Hero Elite League semifinals (2023-24).",
};

// Shown on the Jersey, Membership and Registration pages
export const jerseys = [
  { name: "Home jersey", price: "[Price]", image: "/homekit.jpg" }, // image: e.g. "/jersey-home.jpg" (file in frontend/public)
  { name: "Away jersey", price: "[Price]", image: "/away.jpg" },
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
export const matches = [];