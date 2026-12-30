import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThemePage from "../components/ThemePage";

const honours = [
  { season: "2024–25", title: "HP U-17 Youth League", result: "Champions", image: "u17-champions-2024-25" },
  { season: "2024–25", title: "Himachal U-13 Youth League", result: "Champions", image: "u13-champions-2024-25", poster: true },
  { season: "2023–24", title: "Hero U-17 Youth Cup", result: "Semi-finalists", image: "youth-cup-2023-24", note: "Also known as the AIFF Elite League / U-17 Youth I-League." },
  { season: "2023–24", title: "AIFF U-17 Youth I-League / Elite League", result: "Second in zonal group", image: "elite-league-2023-24" },
  { season: "2023–24", title: "HP U-17 Youth League", result: "Runners-up", image: "u17-2023-24" },
  { season: "2023–24", title: "Himachal U-13 Youth League", result: "Runners-up", image: "u13-2023-24", note: "With an all-Himachali squad." },
  { season: "2022–23", title: "HP U-17 Youth League", result: "Runners-up", image: "u17-2022-23" },
  { season: "2025–26", title: "AIFF U-18 Elite Youth League", result: "Competed", image: "u18-2025-26" },
];

const milestones = [
  { tag: "India U-20", name: "Mohd. Zulkif", text: "Selected for the India U-20 team.", image: "player-zulkif" },
  { tag: "India U-17", name: "Christian Lalthazuala", text: "Called up to the India U-17 team camp.", image: "player-christian-u17" },
  { tag: "Pro club", name: "Christian B. Lalthazuala", text: "Signed for Mohun Bagan Super Giant.", image: "player-christian-mbsg" },
  { tag: "Pro club", name: "Bhaskar Chhetri", text: "Selected for the Jamshedpur FC youth team.", image: "player-bhaskar" },
];

const HP = "Himachal Pradesh";

const squads = [
  {
    season: "2022–23", competition: "Santosh Trophy 2022–23 (Men)",
    players: [["Vishal Dogra", HP, "sq-vishal-dogra"], ["Amandeep Thakur", HP, "sq-amandeep-thakur"], ["Rajat Mehta", HP, "sq-rajat-mehta"]],
  },
  {
    season: "2022–23", competition: "Senior Women's NFC 2022–23",
    players: [
      ["Rijwal Rathore", HP, "sq-rijwal-2022"],
      ["Shabnam Hussain", "J&K", "sq-shabnam-hussain"],
      ["Neetika Thapa", "J&K", "sq-neetika-thapa"],
      ["Prinka Sharma", "J&K", "sq-prinka-sharma"],
      ["Arpita Mahajan", "J&K", "sq-arpita-mahajan"],
    ],
  },
  { season: "2023–24", competition: "Senior Women's NFC 2023–24", players: [["Rijwal Rathore", HP, "sq-rijwal-2023"]] },
  {
    season: "2023–24", competition: "Swami Vivekananda U-20 NFC 2023–24",
    players: [["Rajveer Rathore", HP, "sq-rajveer-2023"], ["N. Dhanraj Singh", "Manipur", "sq-dhanraj-singh"]],
  },
  { season: "2024–25", competition: "Swami Vivekananda U-20 NFC 2024–25", players: [["Rajveer Rathore", HP, "sq-rajveer-2024"]] },
  {
    season: "2025–26", competition: "Swami Vivekananda U-20 NFC 2025–26",
    poster: "u20-2025-26",
    players: [["Nitin Tegta", HP], ["Vansh", HP], ["Shankar", HP], ["Jatin Tegta", HP]],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const seasons = ["2025–26", "2024–25", "2023–24", "2022–23"];

const HonourCard = ({ h }) => (
  <article className="rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-xl transition-shadow overflow-hidden">
    <img
      src={`/achievements/${h.image}.jpg`}
      alt={`${h.title} ${h.season}`}
      loading="lazy"
      className={`w-full aspect-[3/2] bg-gray-100 ${h.poster ? "object-contain" : "object-cover"}`}
    />
    <div className="p-6">
      <p className="text-xs uppercase tracking-widest text-gray-500">{h.season}</p>
      <h3 className="mt-2 text-lg font-bold text-[#71140B]">{h.title}</h3>
      <p className="mt-3 inline-block rounded-full bg-club-red/10 px-4 py-1 text-sm font-semibold text-club-red">{h.result}</p>
      {h.note && <p className="mt-3 text-sm text-gray-600">{h.note}</p>}
    </div>
  </article>
);

const Squad = ({ competition, players, poster }) => (
  <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
    <h3 className="mb-5 text-center font-head uppercase tracking-wide text-xl text-club-red">{competition}</h3>
    {poster && <img src={`/achievements/${poster}.jpg`} alt={competition} loading="lazy" className="mx-auto mb-5 w-full max-w-md rounded-2xl shadow-sm" />}
    <ul className="flex flex-wrap justify-center gap-4">
      {players.map(([name, state, image]) => (
        <li key={name} className="w-[calc(50%-0.5rem)] sm:w-48 overflow-hidden rounded-2xl border border-gray-200 bg-white text-center shadow-sm">
          {image && <img src={`/achievements/${image}.jpg`} alt={`${name}, ${competition}`} loading="lazy" className="w-full aspect-[4/5] object-cover" />}
          <div className="p-3">
            <p className="font-bold text-[#71140B]">{name}</p>
            <p className="text-sm text-gray-600">{state}</p>
          </div>
        </li>
      ))}
    </ul>
  </motion.div>
);

const tabs = [...seasons, "Stepping Up"];

const SubTitle = ({ children }) => (
  <h2 className="mb-6 text-center text-2xl md:text-3xl font-bold text-[#71140B]">{children}</h2>
);

const Season = ({ season }) => {
  const results = honours.filter((h) => h.season === season);
  const selected = squads.filter((s) => s.season === season);

  return (
    <div className="space-y-12">
      <div>
        <SubTitle>Team Achievements</SubTitle>
        <div className="flex flex-wrap justify-center gap-6">
          {results.map((h) => (
            <div key={h.image} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
              <HonourCard h={h} />
            </div>
          ))}
        </div>
      </div>

      {selected.length > 0 && (
        <div className="space-y-12">
          <SubTitle>Squad Selections</SubTitle>
          {selected.map((s) => (
            <Squad key={s.competition} {...s} />
          ))}
        </div>
      )}
    </div>
  );
};

const SteppingUp = () => (
  <div>
    <SubTitle>Stepping Up</SubTitle>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {milestones.map((m) => (
        <article key={m.image} className="rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-xl transition-shadow overflow-hidden">
          <img src={`/achievements/${m.image}.jpg`} alt={`${m.name}: ${m.text}`} loading="lazy" className="w-full aspect-[4/5] object-cover" />
          <div className="p-6">
            <p className="text-xs uppercase tracking-widest text-gray-500">{m.tag}</p>
            <h3 className="mt-2 text-lg font-bold text-[#71140B]">{m.name}</h3>
            <p className="mt-2 text-sm text-gray-600">{m.text}</p>
          </div>
        </article>
      ))}
    </div>
  </div>
);

const Achievements = () => {
  const [active, setActive] = useState(tabs[0]);

  return (
    <ThemePage title="Achievements" intro="Trophies and player milestones since the club was founded in 2022.">
      <div className="max-w-6xl mx-auto px-4 py-10 md:py-14">
        <div className="rounded-3xl bg-white shadow-xl border border-gray-200 p-4 md:p-8">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const isActive = active === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(tab)}
                  className={`relative rounded-full px-5 py-2 font-head uppercase text-sm border transition-all ${
                    isActive
                      ? "text-white border-transparent"
                      : "border-gray-300 text-gray-700 hover:border-club-red hover:text-club-red"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="season-tab-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-club-red to-[#8f180f] shadow-md"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>

          {/* Content */}
          <div className="mt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                {active === "Stepping Up" ? <SteppingUp /> : <Season season={active} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </ThemePage>
  );
};

export default Achievements;