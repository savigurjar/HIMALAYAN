import { motion } from "framer-motion";
import ThemePage, { Section } from "../components/ThemePage";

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
    competition: "Santosh Trophy 2022–23 (Men)",
    players: [["Vishal Dogra", HP, "sq-vishal-dogra"], ["Amandeep Thakur", HP, "sq-amandeep-thakur"], ["Rajat Mehta", HP, "sq-rajat-mehta"]],
  },
  {
    competition: "Senior Women's NFC 2022–23",
    players: [
      ["Rijwal Rathore", HP, "sq-rijwal-2022"],
      ["Shabnam Hussain", "J&K", "sq-shabnam-hussain"],
      ["Neetika Thapa", "J&K", "sq-neetika-thapa"],
      ["Prinka Sharma", "J&K", "sq-prinka-sharma"],
      ["Arpita Mahajan", "J&K", "sq-arpita-mahajan"],
    ],
  },
  { competition: "Senior Women's NFC 2023–24", players: [["Rijwal Rathore", HP, "sq-rijwal-2023"]] },
  {
    competition: "Swami Vivekananda U-20 NFC 2023–24",
    players: [["Rajveer Rathore", HP, "sq-rajveer-2023"], ["N. Dhanraj Singh", "Manipur", "sq-dhanraj-singh"]],
  },
  { competition: "Swami Vivekananda U-20 NFC 2024–25", players: [["Rajveer Rathore", HP, "sq-rajveer-2024"]] },
  {
    competition: "Swami Vivekananda U-20 NFC 2025–26",
    poster: "u20-2025-26",
    players: [["Nitin Tegta", HP], ["Vansh", HP], ["Shankar", HP], ["Jatin Tegta", HP]],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const Achievements = () => (
  <ThemePage title="Achievements" intro="Trophies and player milestones since the club was founded in 2022.">
    <Section eyebrow="Honours" title="Team Achievements">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {honours.map((h) => (
          <article key={h.image} className="rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-xl transition-shadow overflow-hidden">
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
        ))}
      </div>
    </Section>

    <Section eyebrow="Our players" title="Stepping Up" grey>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {milestones.map((m) => (
          <motion.article key={m.image} variants={fadeUp} className="rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-xl transition-shadow overflow-hidden">
            <img src={`/achievements/${m.image}.jpg`} alt={`${m.name}: ${m.text}`} loading="lazy" className="w-full aspect-[4/5] object-cover" />
            <div className="p-6">
              <p className="text-xs uppercase tracking-widest text-gray-500">{m.tag}</p>
              <h3 className="mt-2 text-lg font-bold text-[#71140B]">{m.name}</h3>
              <p className="mt-2 text-sm text-gray-600">{m.text}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>

    <Section eyebrow="National championships" title="Squad Selections">
      <div className="space-y-12">
        {squads.map(({ competition, players, poster }) => (
          <motion.div key={competition} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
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
        ))}
      </div>
    </Section>
  </ThemePage>
);

export default Achievements;
