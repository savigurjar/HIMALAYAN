import { motion } from "framer-motion";
import { Photo } from "../components/ui";
import { players } from "../data/club";

/* ---------- animation helpers ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const SectionTitle = ({ eyebrow, title, light = false }) => (
  <motion.div variants={fadeUp} className="mb-10 text-center">
    {eyebrow && (
      <p
        className={`font-head uppercase tracking-[0.25em] text-xs mb-3 ${
          light ? "text-white/70" : "text-club-red"
        }`}
      >
        {eyebrow}
      </p>
    )}
    <h2
      className={`text-3xl md:text-5xl font-bold ${
        light ? "text-white" : "text-[#71140B]"
      }`}
    >
      {title}
    </h2>
    <div
      className={`mx-auto mt-4 h-1 w-20 rounded-full ${
        light ? "bg-white/60" : "bg-gradient-to-r from-club-red to-[#20A24A]"
      }`}
    />
  </motion.div>
);

const positions = ["Forwards", "Midfielders", "Defenders", "Goalkeepers"];

const positionMeta = {
  Forwards: { icon: "⚡", accent: "from-club-red to-[#8f180f]" },
  Midfielders: { icon: "🎯", accent: "from-[#20A24A] to-[#0f6b2e]" },
  Defenders: { icon: "🛡️", accent: "from-[#71140B] to-[#B92013]" },
  Goalkeepers: { icon: "🧤", accent: "from-gray-700 to-gray-900" },
};

const Team = () => {
  return (
    <main className="bg-white overflow-hidden">
      {/* ================= HERO ================= */}
      <section className="relative bg-gradient-to-br from-club-red via-[#8f180f] to-[#6e130b] text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#20A24A_0,transparent_45%),radial-gradient(circle_at_80%_0%,#ffffff_0,transparent_40%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff12_1px,transparent_1px),linear-gradient(to_bottom,#ffffff12_1px,transparent_1px)] bg-[size:48px_48px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-24 text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-head uppercase text-[10px] sm:text-xs tracking-[0.12em] sm:tracking-[0.35em] break-words text-white/80"
          >
            #ForTheFootballForTheKinnaur
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl md:text-6xl font-extrabold"
          >
            Our Team
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-white/85 text-lg"
          >
            Meet the players carrying Kinnaur onto the national stage — from
            U-13 to the senior squad.
          </motion.p>
        </div>

        <div className="absolute -bottom-1 left-0 right-0 h-10 bg-white [clip-path:polygon(0_100%,100%_0,100%_100%)]" />
      </section>

      {/* ================= TEAM PHOTOS ================= */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <SectionTitle eyebrow="Match day" title="Our squads" />
        <div className="grid md:grid-cols-2 gap-6">
          {["/photos/squad-yellow.jpg", "/photos/squad-red.jpg"].map((src) => (
            <img
              key={src}
              src={src}
              alt="Himalayan FC Kinnaur squad lined up before a match"
              loading="lazy"
              className="w-full rounded-3xl shadow-lg"
            />
          ))}
        </div>
      </section>

      {/* ================= SQUAD ================= */}
      {positions.map((position, idx) => {
        const group = players.filter((p) => p.position === position);
        if (group.length === 0) return null;
        const meta = positionMeta[position] || {
          icon: "⚽",
          accent: "from-club-red to-[#8f180f]",
        };

        return (
          <motion.section
            key={position}
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className={`py-14 md:py-16 ${idx % 2 === 1 ? "bg-gray-50" : "bg-white"}`}
          >
            <div className="max-w-6xl mx-auto px-4">
              {/* Section header */}
              <motion.div
                variants={fadeUp}
                className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${meta.accent} text-white text-xl shadow-md`}
                  >
                    {meta.icon}
                  </span>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-extrabold text-[#71140B]">
                      {position}
                    </h2>
                    <p className="text-sm text-gray-500">
                      {group.length} {group.length === 1 ? "player" : "players"}
                    </p>
                  </div>
                </div>
                <div
                  className={`hidden sm:block h-1 w-24 rounded-full bg-gradient-to-r ${meta.accent}`}
                />
              </motion.div>

              {/* Players grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {group.map((p, i) => (
                  <motion.div
                    key={`${p.name}-${i}`}
                    variants={fadeUp}
                    whileHover={{ y: -6 }}
                    className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-200 transition-shadow"
                  >
                    <div className="relative overflow-hidden">
                      <Photo
                        src={p.image}
                        alt={p.name || "Player photo"}
                        className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

                      {/* Shirt number */}
                      <span className="absolute top-3 left-3 font-head text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg">
                        {p.number}
                      </span>

                      {/* Position pill */}
                      <span className="absolute top-3 right-3 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                        {position}
                      </span>
                    </div>

                    <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-black/40 text-white text-center font-head uppercase tracking-wide py-3 text-sm">
                      {p.name}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        );
      })}

      {/* ================= CTA ================= */}
      <section className="relative bg-gradient-to-r from-club-red to-[#6e130b] text-white py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold"
          >
            Want to wear the badge?
          </motion.h2>
          <p className="mt-3 text-white/85">
            Join our training programs and trials — from youth to senior level.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="/registrations"
              className="rounded-xl bg-white px-6 py-3 font-semibold text-[#71140B] hover:bg-gray-100 transition shadow-lg"
            >
              Registrations
            </a>
            <a
              href="/membership"
              className="rounded-xl border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10 transition"
            >
              Membership
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Team;