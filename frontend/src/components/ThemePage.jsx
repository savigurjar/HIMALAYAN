import { Link } from "react-router";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

export const Section = ({ eyebrow, title, grey = false, children }) => (
  <section className={`py-14 md:py-20 ${grey ? "bg-gray-50" : "bg-white"}`}>
    <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} className="max-w-6xl mx-auto px-4">
      <motion.div variants={fadeUp} className="mb-10 text-center">
        <p className="font-head uppercase tracking-[0.25em] text-xs mb-3 text-club-red">{eyebrow}</p>
        <h2 className="text-3xl md:text-5xl font-bold text-[#71140B]">{title}</h2>
        <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-club-red to-[#20A24A]" />
      </motion.div>
      {children}
    </motion.div>
  </section>
);

export const Card = ({ tag, title, text }) => (
  <motion.article variants={fadeUp} whileHover={{ y: -6 }} className="rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-2xl transition-shadow overflow-hidden">
    <div className="h-2 bg-gradient-to-r from-club-red to-[#20A24A]" />
    <div className="p-6">
      {tag && <span className="inline-block rounded-full bg-gray-100 px-3 py-1 text-[11px] uppercase tracking-wider text-gray-600">{tag}</span>}
      <h3 className="mt-3 text-xl font-bold text-[#71140B]">{title}</h3>
      {text && <p className="mt-3 text-sm text-gray-600 leading-relaxed">{text}</p>}
    </div>
  </motion.article>
);

export const ComingSoon = ({ text }) => (
  <motion.p variants={fadeUp} className="mx-auto max-w-2xl rounded-3xl border border-dashed border-club-red/40 bg-white p-8 text-center text-gray-600">
    {text}
  </motion.p>
);

const ThemePage = ({ title, intro, back = false, children }) => (
  <main className="bg-white overflow-hidden">
    <section className="relative bg-gradient-to-br from-club-red via-[#8f180f] to-[#6e130b] text-white">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#20A24A_0,transparent_45%),radial-gradient(circle_at_80%_0%,#ffffff_0,transparent_40%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff12_1px,transparent_1px),linear-gradient(to_bottom,#ffffff12_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>
      {back && (
        <Link to="/dashboard" className="relative z-10 inline-block m-4 rounded-full border border-white/40 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10">← Back to dashboard</Link>
      )}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative max-w-6xl mx-auto px-4 pt-4 pb-16 md:pb-24 text-center">
        <p className="font-head uppercase text-[10px] sm:text-xs tracking-[0.12em] sm:tracking-[0.35em] break-words text-white/80">#ForTheFootballForTheKinnaur</p>
        <h1 className="mt-4 text-4xl md:text-6xl font-extrabold">{title}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-white/85 text-lg">{intro}</p>
      </motion.div>
      <div className="absolute -bottom-1 left-0 right-0 h-10 bg-white [clip-path:polygon(0_100%,100%_0,100%_100%)]" />
    </section>

    {children}

    <section className="bg-gradient-to-r from-club-red to-[#6e130b] text-white py-16 px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold">Be part of the journey</h2>
      <p className="mt-3 text-white/85">Send your details and the club will contact you.</p>
      <Link to="/registrations" className="mt-7 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-[#71140B] hover:bg-gray-100 transition shadow-lg">
        Register now
      </Link>
    </section>
  </main>
);

export default ThemePage;
