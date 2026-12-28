import { motion } from "framer-motion";
import { Heading, Photo } from "../components/ui";
import { club } from "../data/club";

/* ---------- animation helpers ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const Section = ({ children, className = "" }) => (
  <motion.section
    variants={stagger}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.2 }}
    className={`max-w-6xl mx-auto px-4 py-14 md:py-20 ${className}`}
  >
    {children}
  </motion.section>
);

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

/* ---------- data from the club deck ---------- */
const programs = [
  {
    title: "Annual Residential",
    tag: "Year-round",
    text: "A residential academy that integrates academic studies and football training for a well-rounded education and skill development — a coordinated approach to learning and football, emphasizing holistic growth on and off the field.",
    accent: "from-club-red to-[#8f180f]",
  },
  {
    title: "Monthly Training Camps",
    tag: "3–6 months",
    text: "Intense 3–6 month programs offering professional coaching, fitness training and competitions to improve skills and gain exposure. Structured to challenge players, encourage teamwork and promote personal growth.",
    accent: "from-[#20A24A] to-[#0f6b2e]",
  },
  {
    title: "EmpowerKick",
    tag: "Women's football",
    text: "A women's football training program focused on empowering and developing female players — skill-building, networking and competitive opportunities while promoting gender equality and diversity in the sport.",
    accent: "from-[#71140B] to-[#B92013]",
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

const tournaments = [
  "HP Senior Men's League",
  "Himachal Football League",
  "HP U-17 Youth Championship",
  "HP U-13 Youth Championship",
  "HP U-15 Youth Championship",
  "HP Women's League",
  "Hero U-17 Youth Cup",
  "AIFF U-17 Elite League",
  "AIFF U-18 Elite League",
  "HP Men's Futsal Championship",
  "Administrator's Challenge Cup, Chandigarh",
];

const achievements = [
  { title: "HP U-17 Youth League", result: "Runner-ups", season: "2022–23" },
  { title: "HP U-17 Youth League", result: "Runner-ups", season: "2023–24" },
  { title: "Hero Elite League", result: "Semi-finalists", season: "2023–24" },
];

const Club = () => {
  return (
    <main className="bg-white overflow-hidden">
      {/* ================= HERO ================= */}
      <section className="relative bg-gradient-to-br from-club-red via-[#8f180f] to-[#6e130b] text-white">
        {/* decorative pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#20A24A_0,transparent_45%),radial-gradient(circle_at_80%_0%,#ffffff_0,transparent_40%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff12_1px,transparent_1px),linear-gradient(to_bottom,#ffffff12_1px,transparent_1px)] bg-[size:48px_48px]" />
        </div>

        {/* <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-28 text-center">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-head uppercase tracking-[0.35em] text-xs text-white/80"
          >
            #ForTheFootballForTheKinnaur
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight"
          >
            {club.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-white/85 text-lg"
          >
            From the tribal heart of Himachal Pradesh — putting Kinnaur on the
            national football map.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <span className="rounded-full bg-white/15 px-4 py-2 text-sm backdrop-blur-sm border border-white/20">
              Founded 14 April 2022 · Reckong Peo
            </span>
            <span className="rounded-full bg-white/15 px-4 py-2 text-sm backdrop-blur-sm border border-white/20">
              Kalpa Mini Stadium
            </span>
          </motion.div>
        </div> */}

        {/* angled bottom */}
        <div className="absolute -bottom-1 left-0 right-0 h-10 bg-white [clip-path:polygon(0_100%,100%_0,100%_100%)]" />
      </section>

      {/* ================= HISTORY ================= */}
      <Section>
        <SectionTitle eyebrow="The story" title="Our History" />

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div variants={fadeUp}>
            <Photo
              src={club.teamPhoto}
              alt="Himalayan FC Kinnaur team"
              className="w-full aspect-video rounded-2xl shadow-xl ring-1 ring-black/5"
            />
          </motion.div>

          <motion.div variants={fadeUp} className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              Founded on <strong className="text-[#71140B]">April 14, 2022</strong>, in
              Reckong Peo, Kinnaur, Himalayan FC Kinnaur swiftly carved a niche in
              Indian football. Originating from the tribal heart of Himachal
              Pradesh, the club set out to propel Kinnaur into the national
              footballing spotlight.
            </p>
            <p>
              The club's commitment to all age groups demonstrates inclusivity
              and talent development. The defining moment came in the{" "}
              <strong className="text-[#71140B]">Hero Elite League 2023–24</strong>,
              where Himalayan FC Kinnaur made history as the{" "}
              <strong className="text-[#20A24A]">
                first Himachal club to reach the semi-finals
              </strong>
              , leaving an indelible mark on the region's football landscape.
            </p>
            <p>
              This achievement symbolises resilience and determination. The
              club's legacy is now a source of inspiration for aspiring
              footballers — contributing to the growth of the sport in the
              breathtaking landscapes of Kinnaur.
            </p>
          </motion.div>
        </div>

        {/* stat strip */}
        <motion.div
          variants={fadeUp}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            ["2022", "Founded"],
            ["2023–24", "Elite League semis"],
            ["U-13 → Senior", "All age groups"],
            ["Kinnaur", "Home region"],
          ].map(([big, small]) => (
            <div
              key={small}
              className="rounded-2xl border border-gray-200 bg-gradient-to-b from-white to-gray-50 p-6 text-center shadow-sm"
            >
              <p className="text-2xl md:text-3xl font-extrabold text-[#71140B]">
                {big}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-gray-500">
                {small}
              </p>
            </div>
          ))}
        </motion.div>
      </Section>

      {/* ================= VISION ================= */}
      <section className="relative bg-gray-50 py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle eyebrow="What drives us" title="Our Vision" />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#71140B] to-club-red text-white p-8 md:p-12 shadow-2xl"
          >
            <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full bg-[#20A24A]/30 blur-2xl" />
            <div className="absolute -left-16 -bottom-16 w-56 h-56 rounded-full bg-white/10 blur-2xl" />

            <p className="relative text-lg md:text-xl leading-relaxed text-white/95">
              Himalayan FC Kinnaur aspires to be a{" "}
              <strong>successful and sustainable football club</strong>, competing
              at the highest national level while staying true to our values.
            </p>

            <div className="relative mt-8 grid md:grid-cols-3 gap-4">
              {[
                [
                  "Talent foundation",
                  "Develop talented players, coaches and staff united by passion and dedication — investing in youth development and scouting across Himachal Pradesh and India.",
                ],
                [
                  "Community connection",
                  "Outreach programs, fan engagement and social initiatives that instil pride and belonging among supporters.",
                ],
                [
                  "Long-term success",
                  "Financial stability, strategic investments in infrastructure, technology and marketing, and aligned partnerships.",
                ],
              ].map(([title, text]) => (
                <div
                  key={title}
                  className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-5"
                >
                  <h3 className="font-head uppercase tracking-wide text-sm text-[#20A24A]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm text-white/85 leading-relaxed">
                    {text}
                  </p>
                </div>
              ))}
            </div>

            <p className="relative mt-8 text-white/80 italic">
              Our ultimate goal is to set the benchmark for excellence in Indian
              football — both on and off the pitch.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= HOME STADIUM ================= */}
      <Section>
        <SectionTitle eyebrow="Where we play" title="Our Home Stadium" />

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div variants={fadeUp} className="order-2 md:order-1">
            <h3 className="text-2xl md:text-3xl font-bold text-[#71140B]">
              Kalpa Mini Stadium
            </h3>
            <p className="mt-4 text-gray-700 leading-relaxed">
              Nestled in the frozen embrace of the Himalayas, our home stadium is
              the <strong>Kalpa Mini Stadium</strong>. This ice-clad sanctuary
              serves as both our training ground and the hub for our ongoing
              programs — with full-sized pitches framed by snow-capped peaks.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {["Training ground", "Program hub", "Himalayan backdrop"].map(
                (t) => (
                  <span
                    key={t}
                    className="rounded-full bg-[#20A24A]/10 text-[#0f6b2e] px-4 py-1.5 text-sm font-medium border border-[#20A24A]/20"
                  >
                    {t}
                  </span>
                )
              )}
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="order-1 md:order-2">
            <Photo
              src={club.stadiumPhoto || club.teamPhoto}
              alt="Kalpa Mini Stadium"
              className="w-full aspect-video rounded-2xl shadow-xl ring-1 ring-black/5"
            />
          </motion.div>
        </div>
      </Section>

      {/* ================= PROGRAMS ================= */}
      <section className="bg-gray-50 py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle eyebrow="Pathways" title="Our Training Programs" />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {programs.map((p) => (
              <motion.article
                key={p.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="group relative rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-2xl transition-shadow overflow-hidden"
              >
                <div
                  className={`h-2 w-full bg-gradient-to-r ${p.accent}`}
                />
                <div className="p-6">
                  <span className="inline-block rounded-full bg-gray-100 px-3 py-1 text-[11px] uppercase tracking-wider text-gray-600">
                    {p.tag}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-[#71140B]">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                    {p.text}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= FACILITIES ================= */}
      <Section>
        <SectionTitle eyebrow="Built for performance" title="Facilities" />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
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
        </motion.div>
      </Section>

      {/* ================= TOURNAMENTS ================= */}
      <section className="relative bg-gradient-to-br from-[#71140B] to-[#3d0a06] text-white py-14 md:py-20">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_0%,#20A24A_0,transparent_50%)]" />
        <div className="relative max-w-6xl mx-auto px-4">
          <SectionTitle
            eyebrow="Competition"
            title="Tournaments We've Played"
            light
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-3"
          >
            {tournaments.map((t) => (
              <motion.span
                key={t}
                variants={fadeUp}
                whileHover={{ scale: 1.05 }}
                className="rounded-full border border-white/25 bg-white/10 backdrop-blur-sm px-5 py-2.5 text-sm font-medium text-white/90 hover:bg-[#20A24A]/30 hover:border-[#20A24A]/50 transition"
              >
                {t}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= ACHIEVEMENTS ================= */}
      <Section>
        <SectionTitle eyebrow="Milestones" title="Notable Achievements" />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {achievements.map((a, i) => (
            <motion.div
              key={`${a.title}-${a.season}`}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="relative rounded-3xl border border-gray-200 bg-white p-7 text-center shadow-sm hover:shadow-xl transition-shadow"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#20A24A] to-[#0f6b2e] text-white text-2xl shadow-lg">
                🏆
              </div>
              <p className="text-xs uppercase tracking-widest text-gray-500">
                {a.season}
              </p>
              <h3 className="mt-2 text-lg font-bold text-[#71140B]">
                {a.title}
              </h3>
              <p className="mt-2 inline-block rounded-full bg-club-red/10 px-4 py-1 text-sm font-semibold text-club-red">
                {a.result}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* ================= VALUES (kept from existing data) ================= */}
      {club.values?.length > 0 && (
        <section className="bg-gray-50 py-14 md:py-20">
          <div className="max-w-6xl mx-auto px-4">
            <SectionTitle eyebrow="What we stand for" title="Our Values" />
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid sm:grid-cols-3 gap-4"
            >
              {club.values.map((v) => (
                <motion.p
                  key={v}
                  variants={fadeUp}
                  className="rounded-2xl border border-gray-200 bg-white p-6 text-center font-head uppercase text-xl text-club-red shadow-sm"
                >
                  {v}
                </motion.p>
              ))}
            </motion.div>
          </div>
        </section>
      )}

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
            Be part of the journey
          </motion.h2>
          <p className="mt-3 text-white/85">
            Join the Himalayan FC Kinnaur family — as a player, supporter or
            partner.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="/membership"
              className="rounded-xl bg-white px-6 py-3 font-semibold text-[#71140B] hover:bg-gray-100 transition shadow-lg"
            >
              Membership
            </a>
            <a
              href="/registrations"
              className="rounded-xl border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10 transition"
            >
              Registrations
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Club;