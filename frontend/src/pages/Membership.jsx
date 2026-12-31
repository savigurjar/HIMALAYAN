import { motion } from "framer-motion";
import ApplyForm from "../components/ApplyForm";
import { plans } from "../data/club";

/* ---------- animation helpers ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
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

/* ---------- PPT-derived benefits ---------- */
const supports = [
  {
    title: "Youth development",
    text: "Investing in talented players, coaches and staff — scouting across Himachal Pradesh and India, from U-13 to senior level.",
    icon: "⚽",
  },
  {
    title: "Training programs",
    text: "Annual residential academy, monthly training camps and EmpowerKick women's football — professional coaching, fitness and competitions.",
    icon: "🏋️",
  },
  {
    title: "Community & pride",
    text: "Outreach programs, fan engagement and social initiatives that instil pride and belonging among supporters.",
    icon: "🤝",
  },
  {
    title: "Facilities & care",
    text: "Reckong Peo Mini Stadium, full-sized pitches, AFC/AIFF licensed coaches, athletic diet, accommodation and an in-house physiotherapist.",
    icon: "🏟️",
  },
];

const Membership = () => {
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
            Membership
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-white/85 text-lg"
          >
            Become part of the Himalayan FC Kinnaur family — from the tribal
            heart of Himachal Pradesh.
          </motion.p>
        </div>

        <div className="absolute -bottom-1 left-0 right-0 h-10 bg-white [clip-path:polygon(0_100%,100%_0,100%_100%)]" />
      </section>

      {/* ================= PLANS ================= */}
      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-6xl mx-auto px-4 py-14 md:py-20"
      >
        <SectionTitle eyebrow="Join us" title="Choose a plan" />

        <div className="grid sm:grid-cols-2 gap-6">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="relative rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-xl transition-shadow p-7 overflow-hidden"
            >
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-club-red to-[#20A24A]" />
              <span className="inline-block rounded-full bg-gray-100 px-3 py-1 text-[11px] uppercase tracking-wider text-gray-600">
                Plan {i + 1}
              </span>
              <h2 className="mt-3 text-2xl font-bold text-[#71140B]">
                {p.name}
              </h2>
              <p className="text-4xl font-black text-club-red my-4">
                {p.price}
              </p>
              <ul className="space-y-2 text-gray-600">
                {p.perks.map((x) => (
                  <li key={x} className="flex items-start gap-2">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#20A24A]/15 text-[#0f6b2e] text-xs font-bold">
                      ✓
                    </span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ================= WHAT MEMBERSHIP SUPPORTS ================= */}
      <section className="bg-gray-50 py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle
            eyebrow="Your support builds"
            title="What membership supports"
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {supports.map((s) => (
              <motion.div
                key={s.title}
                variants={fadeUp}
                whileHover={{ y: -5 }}
                className="rounded-3xl bg-white border border-gray-200 p-6 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="text-3xl">{s.icon}</div>
                <h3 className="mt-3 font-head uppercase tracking-wide text-sm text-[#71140B]">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {s.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= APPLY FORM ================= */}
      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-3xl mx-auto px-4 py-14 md:py-20"
      >
        <SectionTitle eyebrow="Get started" title="Apply for membership" />

        <motion.div
          variants={fadeUp}
          className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm"
        >
          <ApplyForm
            type="membership"
            label="Choose a plan"
            options={plans.map((p) => p.name)}
          />
        </motion.div>
      </motion.section>
    </main>
  );
};

export default Membership;