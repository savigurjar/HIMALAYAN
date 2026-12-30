import { Link } from "react-router";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

const programs = [
  {
    title: "Annual Residential",
    tag: "Year-round",
    text: "A residential academy that combines academic studies with football training, for growth on and off the field.",
    accent: "from-club-red to-[#8f180f]",
  },
  {
    title: "Monthly Training Camps",
    tag: "3–6 months",
    text: "Intensive programmes with professional coaching, fitness training and competitions to build skills and gain exposure.",
    accent: "from-[#20A24A] to-[#0f6b2e]",
  },
  {
    title: "EmpowerKick",
    tag: "Women's football",
    text: "Skill-building, networking and competitive opportunities to develop female players.",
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

const SectionTitle = ({ eyebrow, title }) => (
  <motion.div variants={fadeUp} className="mb-10 text-center">
    <p className="font-head uppercase tracking-[0.25em] text-xs mb-3 text-club-red">{eyebrow}</p>
    <h2 className="text-3xl md:text-5xl font-bold text-[#71140B]">{title}</h2>
    <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-club-red to-[#20A24A]" />
  </motion.div>
);

const Reveal = ({ children, className = "" }) => (
  <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} className={className}>
    {children}
  </motion.div>
);

const Training = () => (
  <main className="bg-white overflow-hidden">
    {/* Hero */}
    <section className="relative bg-gradient-to-br from-club-red via-[#8f180f] to-[#6e130b] text-white">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#20A24A_0,transparent_45%),radial-gradient(circle_at_80%_0%,#ffffff_0,transparent_40%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff12_1px,transparent_1px),linear-gradient(to_bottom,#ffffff12_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>
      <Link to="/dashboard" className="relative z-10 inline-block m-4 rounded-full border border-white/40 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10">← Back to dashboard</Link>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative max-w-6xl mx-auto px-4 pt-4 pb-16 md:pb-24 text-center">
        <p className="font-head uppercase text-[10px] sm:text-xs tracking-[0.12em] sm:tracking-[0.35em] break-words text-white/80">#ForTheFootballForTheKinnaur</p>
        <h1 className="mt-4 text-4xl md:text-6xl font-extrabold">Training</h1>
        <p className="mx-auto mt-5 max-w-2xl text-white/85 text-lg">
          Programmes for players in Kinnaur, from the residential academy to women's football.
        </p>
      </motion.div>
      <div className="absolute -bottom-1 left-0 right-0 h-10 bg-white [clip-path:polygon(0_100%,100%_0,100%_100%)]" />
    </section>

    {/* Programmes */}
    <Reveal className="max-w-6xl mx-auto px-4 py-14 md:py-20">
      <SectionTitle eyebrow="Pathways" title="Training Programs" />
      <div className="grid md:grid-cols-3 gap-6">
        {programs.map((p) => (
          <motion.article key={p.title} variants={fadeUp} whileHover={{ y: -6 }} className="rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-2xl transition-shadow overflow-hidden">
            <div className={`h-2 bg-gradient-to-r ${p.accent}`} />
            <div className="p-6">
              <span className="inline-block rounded-full bg-gray-100 px-3 py-1 text-[11px] uppercase tracking-wider text-gray-600">{p.tag}</span>
              <h3 className="mt-3 text-xl font-bold text-[#71140B]">{p.title}</h3>
              <p className="mt-3 text-sm text-gray-600 leading-relaxed">{p.text}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </Reveal>

    {/* Facilities */}
    <section className="bg-gray-50 py-14 md:py-20">
      <Reveal className="max-w-6xl mx-auto px-4">
        <SectionTitle eyebrow="Built for performance" title="What players get" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {facilities.map((f) => (
            <motion.div key={f} variants={fadeUp} className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-club-red to-[#8f180f] text-white text-sm font-bold">✓</span>
              <p className="font-head uppercase tracking-wide text-sm text-gray-800">{f}</p>
            </motion.div>
          ))}
        </div>
      </Reveal>
    </section>

    {/* Call to action */}
    <section className="bg-gradient-to-r from-club-red to-[#6e130b] text-white py-16 px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold">Ready to train with us?</h2>
      <p className="mt-3 text-white/85">Send your details and the club will contact you.</p>
      <Link to="/registrations" className="mt-7 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-[#71140B] hover:bg-gray-100 transition shadow-lg">
        Register now
      </Link>
    </section>
  </main>
);

export default Training;
