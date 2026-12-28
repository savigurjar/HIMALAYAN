// import PageShell from "../components/PageShell";
// import ApplyForm from "../components/ApplyForm";
// import { jerseys } from "../data/club";

// const SIZES = ["S", "M", "L", "XL"];

// const Jersey = () => {
//   const options = jerseys.flatMap((j) =>
//     SIZES.map((s) => `${j.name} - ${s}`)
//   );

//   return (
//     <PageShell
//       title="Jerseys"
//       intro="Wear the club colours. Send an enquiry and we will contact you."
//     >
//       <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
//         {jerseys.map((j) => (
//           <article
//             key={j.name}
//             className="group rounded-xl border border-gray-200 p-2.5 text-center shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-club-red hover:shadow-md"
//           >
//             <div className="flex aspect-square items-center justify-center overflow-hidden rounded-lg">
//               {j.image ? (
//                 <img
//                   src={j.image}
//                   alt={j.name}
//                   loading="lazy"
//                   className="max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
//                 />
//               ) : (
//                 <span className="text-xs text-gray-400">[Photo]</span>
//               )}
//             </div>

//             <h2 className="mt-2 text-sm font-bold leading-tight">{j.name}</h2>
//             <p className="mt-0.5 text-sm font-semibold text-club-red">{j.price}</p>

//             <div
//               className="mt-2 flex flex-wrap justify-center gap-1"
//               aria-label="Available sizes"
//             >
//               {SIZES.map((s) => (
//                 <span
//                   key={s}
//                   className="rounded-full border border-gray-300 px-1.5 py-0.5 text-[10px] font-medium text-gray-600"
//                 >
//                   {s}
//                 </span>
//               ))}
//             </div>
//           </article>
//         ))}
//       </div>

//       <div className="mt-8">
//         <ApplyForm
//           type="jersey"
//           label="Jersey and size"
//           options={options}
//         />
//       </div>
//     </PageShell>
//   );
// };

// export default Jersey;

import { motion } from "framer-motion";
import ApplyForm from "../components/ApplyForm";
import { jerseys } from "../data/club";

const SIZES = ["S", "M", "L", "XL"];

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

const Jersey = () => {
  const options = jerseys.flatMap((j) =>
    SIZES.map((s) => `${j.name} - ${s}`)
  );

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
            className="font-head uppercase tracking-[0.35em] text-xs text-white/80"
          >
            #ForTheFootballForTheKinnaur
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl md:text-6xl font-extrabold"
          >
            Jerseys
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-white/85 text-lg"
          >
            Wear the club colours. Send an enquiry and we will contact you.
          </motion.p>
        </div>

        <div className="absolute -bottom-1 left-0 right-0 h-10 bg-white [clip-path:polygon(0_100%,100%_0,100%_100%)]" />
      </section>

      {/* ================= PRODUCTS ================= */}
      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-6xl mx-auto px-4 py-14 md:py-20"
      >
        <SectionTitle eyebrow="Club shop" title="Choose your jersey" />

        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {jerseys.map((j) => (
            <motion.article
              key={j.name}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl border border-gray-200 bg-white p-3 text-center shadow-sm transition-shadow hover:shadow-xl overflow-hidden"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-club-red to-[#20A24A] opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-gray-50">
                {j.image ? (
                  <img
                    src={j.image}
                    alt={j.name}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                ) : (
                  <span className="text-xs text-gray-400">[Photo]</span>
                )}
              </div>

              <h2 className="mt-3 text-sm font-bold leading-tight text-[#71140B]">
                {j.name}
              </h2>
              <p className="mt-1 text-base font-extrabold text-club-red">
                {j.price}
              </p>

              <div
                className="mt-3 flex flex-wrap justify-center gap-1"
                aria-label="Available sizes"
              >
                {SIZES.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-gray-300 bg-white px-2 py-0.5 text-[10px] font-semibold text-gray-600 group-hover:border-club-red/40 transition-colors"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>

      {/* ================= ENQUIRY FORM ================= */}
      <section className="bg-gray-50 py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-4">
          <SectionTitle eyebrow="Order enquiry" title="Request a jersey" />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm"
          >
            <ApplyForm
              type="jersey"
              label="Jersey and size"
              options={options}
              showAddress
              addressLabel="Delivery address"
            />
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Jersey;