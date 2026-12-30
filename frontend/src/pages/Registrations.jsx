import { motion } from "framer-motion";
import ApplyForm from "../components/ApplyForm";
import { roles } from "../data/club";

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

/* ---------- PPT-derived content ---------- */
const ageGroups = [
  { label: "U-13", note: "HP U-13 Youth Championship" },
  { label: "U-15", note: "HP U-15 Youth Championship" },
  { label: "U-17", note: "HP U-17 Youth League · Hero U-17 Youth Cup" },
  { label: "U-18", note: "AIFF U-18 Elite League" },
  { label: "Senior", note: "HP Senior Men's League · Himachal Football League" },
  { label: "Women", note: "HP Women's League · EmpowerKick" },
];

const programs = [
  {
    name: "Annual Residential",
    tag: "Year-round",
    text: "Residential academy integrating academic studies and football training — holistic growth on and off the field.",
  },
  {
    name: "Monthly Training Camps",
    tag: "3–6 months",
    text: "Intense camps with professional coaching, fitness training and competitions to improve skills and gain exposure.",
  },
  {
    name: "EmpowerKick",
    tag: "Women's football",
    text: "Women's program focused on empowering female players — skill-building, networking and competitive opportunities.",
  },
];

const facilities = [
  "Five days training",
  "Weekly practice matches",
  "Full-sized football pitches",
  "Technical and tactical training",
  "AFC / AIFF licensed coaches",
  "Athletic diet",
  "Best accommodation",
  "In-house physiotherapist",
];

const Registrations = () => {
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
            Registrations
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-white/85 text-lg"
          >
            Trials, matchday roles and press accreditation — join the
            Himalayan FC Kinnaur journey.
          </motion.p>
        </div>

        <div className="absolute -bottom-1 left-0 right-0 h-10 bg-white [clip-path:polygon(0_100%,100%_0,100%_100%)]" />
      </section>

      {/* ================= AGE GROUPS ================= */}
      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-6xl mx-auto px-4 py-14 md:py-20"
      >
        <SectionTitle eyebrow="All age groups" title="Who can register" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ageGroups.map((g) => (
            <motion.div
              key={g.label}
              variants={fadeUp}
              whileHover={{ y: -5 }}
              className="relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-club-red to-[#20A24A]" />
              <p className="font-head font-extrabold text-3xl text-[#71140B]">
                {g.label}
              </p>
              <p className="mt-2 text-sm text-gray-600">{g.note}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ================= PROGRAMS ================= */}
      <section className="bg-gray-50 py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle eyebrow="Pathways" title="Training programs" />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid md:grid-cols-3 gap-6"
          >
            {programs.map((p) => (
              <motion.article
                key={p.name}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="rounded-3xl bg-white border border-gray-200 p-6 shadow-sm hover:shadow-xl transition-shadow"
              >
                <span className="inline-block rounded-full bg-gray-100 px-3 py-1 text-[11px] uppercase tracking-wider text-gray-600">
                  {p.tag}
                </span>
                <h3 className="mt-3 text-xl font-bold text-[#71140B]">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {p.text}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= FACILITIES ================= */}
      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-6xl mx-auto px-4 py-14 md:py-20"
      >
        <SectionTitle eyebrow="What you get" title="Facilities & support" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {facilities.map((f) => (
            <motion.div
              key={f}
              variants={fadeUp}
              whileHover={{ scale: 1.03 }}
              className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:border-[#20A24A]/40 hover:shadow-md transition"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-club-red to-[#8f180f] text-white text-sm font-bold">
                ✓
              </span>
              <p className="font-head uppercase tracking-wide text-sm text-gray-800">
                {f}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ================= APPLY FORM ================= */}
      {/* ================= APPLY FORM ================= */}
<section className="relative overflow-hidden bg-gradient-to-br from-[#71140B] via-[#5a0f08] to-[#3d0a06] text-white py-16 md:py-24">
  {/* decorative layers */}
  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_0%,#20A24A_0,transparent_50%)]" />
  <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#20A24A]/20 blur-3xl" />
  <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-club-red/30 blur-3xl" />

  <div className="relative max-w-5xl mx-auto px-4">
    <SectionTitle eyebrow="Get started" title="Register with us" light />

    <div className="mt-10 grid lg:grid-cols-5 gap-8 items-start">
      {/* Left: info panel */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="lg:col-span-2 space-y-5"
      >
        <p className="text-white/85 leading-relaxed">
          Ready to step onto the pitch with{" "}
          <strong className="text-white">Himalayan FC Kinnaur</strong>? Fill in
          the form and our team will get back to you.
        </p>

        <ul className="space-y-3">
          {[
            "Open to all age groups — U-13 to senior",
            "AFC / AIFF licensed coaches",
            "Trials, matchday roles and press accreditation",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-white/80">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#20A24A] text-white text-xs font-bold">
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>

        <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-4">
          <p className="font-head uppercase tracking-wide text-xs text-[#20A24A]">
            Need help?
          </p>
          <p className="mt-1 text-sm text-white/80">
            Reach us at{" "}
            <a
              href="mailto:hello@himalayanfckinnaur.com"
              className="underline hover:text-[#20A24A] transition-colors"
            >
              hello@himalayanfckinnaur.com
            </a>
          </p>
        </div>
      </motion.div>

      {/* Right: form card */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="lg:col-span-3 relative"
      >
        {/* gradient border wrapper */}
        <div className="rounded-3xl bg-gradient-to-br from-white/60 via-white/20 to-transparent p-[2px] shadow-2xl">
          <div className="rounded-3xl bg-white text-gray-900 p-6 md:p-8">
            <div className="mb-5">
              <h3 className="font-head uppercase tracking-wide text-lg text-[#71140B]">
                Registration form
              </h3>
              <p className="text-sm text-gray-500">
                All fields are required unless marked optional.
              </p>
            </div>
            <ApplyForm
              type="registration"
              label="Registering as"
              options={roles}
            />
          </div>
        </div>
      </motion.div>
    </div>
  </div>
</section>
    </main>
  );
};

export default Registrations;