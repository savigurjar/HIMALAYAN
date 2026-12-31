// import { useState } from "react";
// import { Link } from "react-router";
// import { club, jerseys } from "../data/club";
// import useGallery from "../hooks/useGallery";
// import { Heading, Photo, Section } from "../components/ui";
// import { CalendarButton, MatchList, MatchRow } from "../components/Matches";
// import { played, upcoming } from "../data/matches";
// import InstaFeed from "../components/InstaFeed";
// import PhotoSlider from "../components/PhotoSlider";

// const pill =
//   "inline-block rounded-full border border-white px-6 py-2 font-bold hover:bg-white hover:text-club-red transition-colors";

// // one result at a time, chosen with the dots
// const ResultSlider = () => {
//   const list = played.slice(-3).reverse();
//   const [index, setIndex] = useState(0);
//   const current = Math.min(index, Math.max(list.length - 1, 0));

//   if (!list.length) {
//     return (
//       <p className="text-center text-gray-500">
//         Results will appear after the first match.
//       </p>
//     );
//   }

//   return (
//     <div>
//       <div key={current} className="animate-fade-in">
//         <MatchRow match={list[current]} />
//       </div>
//       <div
//         className="mt-4 flex justify-center gap-2"
//         role="tablist"
//         aria-label="Latest results"
//       >
//         {list.map((_, i) => (
//           <button
//             key={i}
//             type="button"
//             role="tab"
//             aria-selected={i === current}
//             aria-label={`Result ${i + 1}`}
//             onClick={() => setIndex(i)}
//             className={`h-2.5 w-2.5 rounded-full transition-all duration-300 hover:scale-125 ${i === current ? "bg-club-red scale-125" : "bg-gray-300"
//               }`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// const Home = () => {
//   const photos = useGallery();

//   return (
//     <div className="bg-white text-gray-900 overflow-x-hidden">
//       <style>{`
//         @keyframes fadeInUp {
//           from { opacity: 0; transform: translateY(24px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes fadeIn {
//           from { opacity: 0; }
//           to   { opacity: 1; }
//         }
//         @keyframes slowZoom {
//           from { transform: scale(1); }
//           to   { transform: scale(1.08); }
//         }
//         @keyframes gradientShift {
//           0%   { background-position: 0% 50%; }
//           50%  { background-position: 100% 50%; }
//           100% { background-position: 0% 50%; }
//         }
//         .animate-fade-in-up { animation: fadeInUp 0.7s ease-out both; }
//         .animate-fade-in    { animation: fadeIn 0.5s ease-out both; }
//         .animate-slow-zoom  { animation: slowZoom 12s ease-in-out infinite alternate; }

//         /* Gradient text: #EF3230 -> #20A24A -> white */
//         .hero-gradient-text {
//           background-image: linear-gradient(
//             90deg,
//             #EF3230 0%,
//             #20A24A 50%,
//             #ffffff 100%
//           );
//           background-size: 200% auto;
//           -webkit-background-clip: text;
//           background-clip: text;
//           color: transparent;
//           -webkit-text-fill-color: transparent;
//           animation: gradientShift 6s ease-in-out infinite;
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .animate-fade-in-up,
//           .animate-fade-in,
//           .animate-slow-zoom,
//           .hero-gradient-text { animation: none; }
//         }
//       `}</style>

//       <h1 className="sr-only">{club.name}</h1>

//       {club.bannerImage && (
//         <div className="relative w-full min-h-screen overflow-hidden">
//           <img
//             src={club.bannerImage}
//             alt={`${club.name} banner`}
//             className="absolute inset-0 w-full h-full object-cover animate-slow-zoom"
//           />
//           <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70" />

//           <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 text-center">
//             <p className="animate-fade-in-up hero-gradient-text font-head font-bold uppercase text-4xl md:text-6xl tracking-wide drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
//               {club.name}
//             </p>
//             {club.tagline && (
//               <p
//                 className="animate-fade-in-up hero-gradient-text mt-3 max-w-xl text-base md:text-lg tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
//                 style={{ animationDelay: "0.15s" }}
//               >
//                 {club.tagline}
//               </p>
//             )}
//           </div>
//         </div>
//       )}

//       <Section>
//         <InstaFeed limit={3} />
//       </Section>

//       <Section title="Latest results">
//         <ResultSlider />
//       </Section>

//       {/* <div className="bg-club-red text-white">
//         <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
//           {club.playerPhotos?.length > 0 && (
//             <PhotoSlider
//               images={club.playerPhotos}
//               alt={`${club.name ?? 'Club'} player photos`}
//               className="w-full aspect-[4/5] max-h-96 rounded-xl overflow-hidden transition-transform duration-500 ease-out hover:scale-[1.02] will-change-transform"
//             />
//           )}

//           <div>
//             <Heading light>About the club</Heading>
//             <p className="mb-6">{club.about}</p>
//             <Link
//               to="/signup"
//               className={`${pill} inline-block transition-transform duration-300 ease-out hover:scale-105 will-change-transform`}
//             >
//               Join us
//             </Link>
//           </div>
//         </div>
//       </div> */}
//       <section
//         aria-labelledby="about-club-heading"
//         className="relative overflow-hidden bg-gradient-to-br from-[#b30000] via-club-red to-[#7a0000] text-white"
//       >
//         {/* Subtle hexagon / snow-mountain texture */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(circle_at_20%_20%,#fff_1px,transparent_1px),radial-gradient(circle_at_80%_0%,#fff_1.5px,transparent_1.5px)] [background-size:36px_36px]"
//         />
//         {/* Soft white glow behind the photo */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute -left-24 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-white/10 blur-3xl"
//         />

//         <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:gap-14">
//           {club.playerPhotos?.length > 0 && (
//             <div className="group relative">
//               {/* Offset frame */}
//               <div
//                 aria-hidden="true"
//                 className="absolute -inset-2 rounded-2xl border border-white/25 transition-transform duration-500 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1"
//               />
//               <PhotoSlider
//                 images={club.playerPhotos}
//                 alt={`${club.name ?? 'Club'} player photos`}
//                 className="relative w-full aspect-[4/5] max-h-96 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/20 transition-transform duration-500 ease-out group-hover:scale-[1.02] will-change-transform"
//               />
//               {/* Bottom fade for legibility */}
//               <div
//                 aria-hidden="true"
//                 className="pointer-events-none absolute inset-x-0 bottom-0 h-24 rounded-b-2xl bg-gradient-to-t from-black/45 to-transparent"
//               />
//             </div>
//           )}

//           <div>
//             <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
//               #ForTheFootballForTheKinnaur
//             </p>

//             <Heading light>
//               <span id="about-club-heading">About the club</span>
//             </Heading>

//             <div
//               aria-hidden="true"
//               className="my-5 h-1 w-16 rounded-full bg-gradient-to-r from-green-600 via-white to-green-600"
//             />

//             <p className="mb-8 max-w-prose text-base/7 text-white/90 md:text-lg/8">
//               {club.about}
//             </p>

//             <div className="flex flex-wrap items-center gap-4">
//               <Link
//                 to="/signup"
//                 className={`${pill} inline-flex items-center gap-2 px-6 py-3 font-semibold shadow-lg shadow-black/20 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-105 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white will-change-transform`}
//               >
//                 Join us
//                 <span aria-hidden="true">→</span>
//               </Link>

//               <a
//                 href="#programs"
//                 className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-semibold text-white/90 backdrop-blur-sm transition-colors duration-300 hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
//               >
//                 Explore programs
//               </a>
//             </div>
//           </div>
//         </div>
//       </section>



//       <Section title="Upcoming fixtures">
//         <MatchList
//           list={upcoming.slice(0, 3)}
//           empty="New fixtures will be announced soon."
//         />
//         <Link
//           to="/fixtures"
//           className="mt-6 inline-block font-bold text-club-red hover:underline"
//         >
//           View all fixtures →
//         </Link>
//       </Section>



//       {club.teamPhoto && (
//         <section className="bg-gradient-to-b from-club-red to-[#6e130b] text-white overflow-hidden">
//           <div className="max-w-6xl mx-auto px-4 pt-12">
//             <div className="text-center mb-6">
//               <h2 className="font-head font-bold uppercase text-4xl md:text-5xl">Our team</h2>
//               {/* <p className="mt-2 text-white/80">{club.values.join(" · ")}</p> */}
//               <Link to="/team" className={`${pill} mt-5`}>Meet the squad</Link>
//             </div>
//             <img
//               src={club.teamPhoto}
//               alt={`${club.name} team`}
//               loading="lazy"
//               className="block w-full h-auto"
//             />
//           </div>
//         </section>
//       )}



//       <div className="border-y border-gray-200 text-center px-4 py-12">
//         <Heading>Get every fixture on your phone</Heading>
//         <CalendarButton />
//       </div>
//       <Section title="Shop merch">
//         <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 -mx-1 px-1">
//           {jerseys.map((j) => (
//             <Link
//               key={j.name}
//               to="/jersey"
//               className="group snap-start shrink-0 w-44 sm:w-52 rounded-xl border border-gray-200 p-2.5 text-center shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-club-red hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-club-red"
//             >
//               <div className="relative w-full aspect-square overflow-hidden rounded-lg flex items-center justify-center">
//                 <Photo
//                   src={j.image}
//                   alt={j.name}
//                   className="max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
//                 />
//                 <span className="absolute left-1.5 top-1.5 rounded-full bg-club-red px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
//                   Official
//                 </span>
//               </div>

//               <p className="mt-2 text-sm font-bold leading-tight">{j.name}</p>
//               <p className="mt-0.5 text-sm font-semibold text-club-red">{j.price}</p>

//               <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-gray-700 transition-colors group-hover:text-club-red">
//                 View
//                 <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
//               </span>
//             </Link>
//           ))}
//         </div>
//       </Section>


//       <Section title="Photos and videos">
//         <div className="grid md:grid-cols-3 gap-4">
//           {club.videos?.length
//             ? club.videos
//               .slice(0, 3)
//               .map((id) => (
//                 <iframe
//                   key={id}
//                   className="w-full aspect-video rounded-xl transition-shadow duration-300 hover:shadow-xl"
//                   src={`https://www.youtube-nocookie.com/embed/${id}`}
//                   title="Club video"
//                   loading="lazy"
//                   allowFullScreen
//                 />
//               ))
//             : photos
//               .slice(0, 3)
//               .map((g, i) => (
//                 <Photo
//                   key={g._id || i}
//                   src={g.image}
//                   alt="Match photo"
//                   className="w-full aspect-video rounded-xl transition-transform duration-500 hover:scale-[1.02]"
//                 />
//               ))}
//         </div>
//         <Link
//           to="/gallery"
//           className="mt-6 inline-block font-bold text-club-red hover:underline"
//         >
//           See the gallery →
//         </Link>
//       </Section>

//       <Section title="Our partners">
//         <div className="grid sm:grid-cols-3 gap-4">
//           {club.partners.map((p, i) => (
//             <div
//               key={i}
//               className="border border-gray-200 rounded-xl p-6 text-center text-gray-600 transition-all duration-300 hover:border-club-red hover:shadow-md hover:-translate-y-1"
//             >
//               {p}
//             </div>
//           ))}
//         </div>
//       </Section>
//     </div>
//   );
// };

// export default Home;

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { club, jerseys } from "../data/club";
import JerseySlider from "../components/JerseySlider";
import useGallery from "../hooks/useGallery";
import { Heading, Photo, Section } from "../components/ui";
import { CalendarButton, MatchList, MatchRow } from "../components/Matches";
import { played, upcoming } from "../data/matches";
import InstaFeed from "../components/InstaFeed";
import PhotoSlider from "../components/PhotoSlider";

const pill =
  "inline-block rounded-full border border-white px-6 py-2 font-bold hover:bg-white hover:text-club-red transition-colors";

// Reveal-on-scroll wrapper
const Reveal = ({ children, className = "", delay = 0, y = 24 }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transform: visible ? "translateY(0)" : `translateY(${y}px)`,
        opacity: visible ? 1 : 0,
      }}
      className={`transition-all duration-700 ease-out ${className}`}
    >
      {children}
    </div>
  );
};

// one result at a time, chosen with the dots
const ResultSlider = () => {
  const list = played.slice(-3).reverse();
  const [index, setIndex] = useState(0);
  const current = Math.min(index, Math.max(list.length - 1, 0));

  if (!list.length) {
    return (
      <p className="text-center text-gray-500">
        Results will appear after the first match.
      </p>
    );
  }

  return (
    <div>
      <div key={current} className="animate-fade-in">
        <MatchRow match={list[current]} />
      </div>
      <div
        className="mt-4 flex justify-center gap-2"
        role="tablist"
        aria-label="Latest results"
      >
        {list.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === current}
            aria-label={`Result ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2.5 w-2.5 rounded-full transition-all duration-300 hover:scale-125 ${i === current ? "bg-club-red scale-125" : "bg-gray-300"
              }`}
          />
        ))}
      </div>
    </div>
  );
};

const Home = () => {
  const photos = useGallery();

  // Home banner: show the next photo every 5 seconds
  const slides = club.bannerSlides?.length ? club.bannerSlides : [club.bannerImage];
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    if (slides.length < 2) return;
    const timer = setInterval(() => setSlide((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="bg-white text-gray-900 overflow-x-hidden">
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes slowZoom {
          from { transform: scale(1); }
          to   { transform: scale(1.08); }
        }
        @keyframes gradientShift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-8px); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(239, 50, 48, 0.35); }
          50%      { box-shadow: 0 0 0 10px rgba(239, 50, 48, 0); }
        }
        @keyframes borderDance {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes kenburns {
          0%   { transform: scale(1) translate(0, 0); }
          100% { transform: scale(1.12) translate(1%, -1%); }
        }

        .animate-fade-in-up { animation: fadeInUp 0.7s ease-out both; }
        .animate-fade-in    { animation: fadeIn 0.5s ease-out both; }
        .animate-slow-zoom  { animation: slowZoom 12s ease-in-out infinite alternate; }
        .animate-float      { animation: float 4s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulseGlow 2.2s ease-in-out infinite; }

        /* Gradient text: #EF3230 -> #20A24A -> white */
        .hero-gradient-text {
          background-image: linear-gradient(
            90deg,
            #EF3230 0%,
            #20A24A 50%,
            #ffffff 100%
          );
          background-size:200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
          animation: gradientShift 6s ease-in-out infinite;
        }

        /* Shimmering section heading underline */
        .shimmer-line {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(239,50,48,0.7),
            transparent
          );
          background-size: 200% 100%;
          animation: shimmer 3s linear infinite;
        }

        /* Animated gradient border for cards */
        .gradient-border {
          position: relative;
          background: linear-gradient(#fff, #fff) padding-box,
            linear-gradient(90deg, #EF3230, #20A24A, #EF3230) border-box;
          border: 1px solid transparent;
          background-size: 200% 100%;
          animation: borderDance 5s ease infinite;
        }

        /* Glass effect */
        .glass {
          background: rgba(255,255,255,0.7);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
        .glass-dark {
          background: rgba(0,0,0,0.25);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        /* Ken Burns for team photo */
        .animate-kenburns { animation: kenburns 18s ease-in-out infinite alternate; }

        @media (prefers-reduced-motion: reduce) {
          .animate-fade-in-up,
          .animate-fade-in,
          .animate-slow-zoom,
          .animate-float,
          .animate-pulse-glow,
          .animate-kenburns,
          .hero-gradient-text,
          .shimmer-line,
          .gradient-border { animation: none !important; }
        }


        /* Shine sweep across partner card on hover */
.partner-shine::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    115deg,
    transparent 20%,
    rgba(255, 255, 255, 0.65) 50%,
    transparent 80%
  );
  transform: translateX(-120%);
  transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
  z-index: 1;
}
.partner-shine:hover::before {
  transform: translateX(120%);
}

/* Soft animated outer glow for hovered cards */
@keyframes partnerGlow {
  0%, 100% { box-shadow: 0 10px 30px -10px rgba(239, 50, 48, 0.25); }
  50%      { box-shadow: 0 14px 36px -8px rgba(32, 162, 74, 0.30); }
}
.partner-glow:hover {
  animation: partnerGlow 3s ease-in-out infinite;
}

/* Dotted radial accent background (snow / hex vibe) */
.partner-dots {
  background-image: radial-gradient(rgba(113, 20, 11, 0.08) 1px, transparent 1px);
  background-size: 16px 16px;
}
      `}</style>

      <h1 className="sr-only">{club.name}</h1>

      {/* HERO */}
      {club.bannerImage && (
        <div className="relative w-full min-h-screen overflow-hidden">
          {slides.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={i === slide ? `${club.name} banner` : ""}
              className={`absolute inset-0 w-full h-full object-cover animate-slow-zoom transition-opacity duration-1000 ${
                i === slide ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70" />

          {/* floating blur orbs */}
          <div className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-club-red/30 blur-3xl animate-float" />
          <div
            className="pointer-events-none absolute bottom-10 right-0 w-96 h-96 rounded-full bg-green-500/20 blur-3xl animate-float"
            style={{ animationDelay: "1.2s" }}
          />

          <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 text-center">
            <p className="animate-fade-in-up hero-gradient-text font-head font-bold uppercase text-4xl md:text-6xl tracking-wide drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
              {club.name}
            </p>
            {club.tagline && (
              <p
                className="animate-fade-in-up hero-gradient-text mt-3 max-w-xl text-base md:text-lg tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
                style={{ animationDelay: "0.15s" }}
              >
                {club.tagline}
              </p>
            )}

            <div
              className="animate-fade-in-up mt-8 flex flex-wrap justify-center gap-3"
              style={{ animationDelay: "0.3s" }}
            >
              <Link
                to="/signup"
                className="rounded-full bg-club-red px-7 py-3 font-bold text-white shadow-lg shadow-black/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl animate-pulse-glow"
              >
                Join the club
              </Link>
              <Link
                to="/fixtures"
                className="glass-dark rounded-full border border-white/40 px-7 py-3 font-bold text-white transition-all duration-300 hover:border-white hover:bg-white/15"
              >
                View fixtures
              </Link>
            </div>
          </div>

          {/* scroll hint */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 animate-float text-white/70 text-xs tracking-widest uppercase">
            Scroll
          </div>
        </div>
      )}

      {/* <Reveal>
        <Section>
          <InstaFeed limit={3} />
        </Section>
      </Reveal> */}

      <Reveal>
  <InstaFeed limit={3} />
</Reveal>

      <Reveal>
        <Section title="Latest results">
          <ResultSlider />
        </Section>
      </Reveal>

      {/* ABOUT */}
      <section
        aria-labelledby="about-club-heading"
        className="relative overflow-hidden bg-gradient-to-br from-[#b30000] via-club-red to-[#7a0000] text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(circle_at_20%_20%,#fff_1px,transparent_1px),radial-gradient(circle_at_80%_0%,#fff_1.5px,transparent_1.5px)] [background-size:36px_36px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-white/10 blur-3xl animate-float"
        />

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-16 md:grid-cols-2 md:gap-14">
          {club.playerPhotos?.length > 0 && (
            <Reveal>
              <div className="group relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-2xl border border-white/25 transition-transform duration-500 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1"
                />
                <PhotoSlider
                  images={club.playerPhotos}
                  alt={`${club.name ?? "Club"} player photos`}
                  className="relative w-full aspect-[4/5] max-h-96 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/20 transition-transform duration-500 ease-out group-hover:scale-[1.02] will-change-transform"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 rounded-b-2xl bg-gradient-to-t from-black/45 to-transparent"
                />
              </div>
            </Reveal>
          )}

          <Reveal delay={120}>
            <div>
              <p className="mb-3 break-words text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.25em] text-white/70">
                #ForTheFootballForTheKinnaur
              </p>

              <Heading light>
                <span id="about-club-heading">About the club</span>
              </Heading>

              <div
                aria-hidden="true"
                className="shimmer-line my-5 h-1 w-16 rounded-full"
              />

              <p className="mb-8 max-w-prose text-base/7 text-white/90 md:text-lg/8">
                {club.about}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/signup"
                  className={`${pill} inline-flex items-center gap-2 px-6 py-3 font-semibold shadow-lg shadow-black/20 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-105 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white will-change-transform`}
                >
                  Join us
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  to="/our-club"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-semibold text-white/90 backdrop-blur-sm transition-colors duration-300 hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Explore programs
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Reveal>
        <Section title="Upcoming fixtures">
          <MatchList
            list={upcoming.slice(0, 3)}
            empty="New fixtures will be announced soon."
          />
          <Link
            to="/fixtures"
            className="mt-6 inline-block font-bold text-club-red hover:underline"
          >
            View all fixtures →
          </Link>
        </Section>
      </Reveal>

      {/* TEAM */}
      {club.teamPhoto && (
        <section className="bg-gradient-to-b from-club-red to-[#6e130b] text-white overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 pt-12">
            <Reveal>
              <div className="text-center mb-6">
                <h2 className="font-head font-bold uppercase text-4xl md:text-5xl">
                  Our team
                </h2>
                <div
                  aria-hidden="true"
                  className="shimmer-line mx-auto mt-4 h-1 w-24 rounded-full"
                />
                <Link to="/team" className={`${pill} mt-5`}>
                  Meet the squad
                </Link>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <img
                src={club.teamPhoto}
                alt={`${club.name} team`}
                loading="lazy"
                className="block w-full h-auto animate-kenburns"
              />
            </Reveal>
          </div>
        </section>
      )}

      <Reveal>
        <div className="border-y border-gray-200 text-center px-4 py-12">
          <Heading>Get every fixture on your phone</Heading>
          <CalendarButton />
        </div>
      </Reveal>

      {/* MERCH */}
      <Reveal>
  <Section title="Shop merch">
    <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {jerseys.map((j) => (
        <Link
          key={j.name}
          to="/jersey"
          className="group relative overflow-hidden rounded-2xl bg-white p-3 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
        >
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-club-red to-[#20A24A] opacity-0 transition-opacity group-hover:opacity-100" />

          <JerseySlider images={j.images} alt={j.name} />

          <p className="mt-3 text-sm font-bold leading-tight text-[#71140B]">
            {j.name}
          </p>
          <p className="mt-1 text-base font-extrabold text-club-red">
            {j.price}
          </p>

          <div className="mt-3 flex flex-wrap justify-center gap-1">
            {["S", "M", "L", "XL"].map((s) => (
              <span
                key={s}
                className="rounded-full border border-gray-300 bg-white px-2 py-0.5 text-[10px] font-semibold text-gray-600 transition-colors group-hover:border-club-red/40"
              >
                {s}
              </span>
            ))}
          </div>
        </Link>
      ))}
    </div>
  </Section>
</Reveal>

      {/* MEDIA */}
      <Reveal>
        <Section title="Photos and videos">
          <div className="grid md:grid-cols-3 gap-4">
            {club.videos?.length
              ? club.videos.slice(0, 3).map((id) => (
                <iframe
                  key={id}
                  className="w-full aspect-video rounded-xl transition-shadow duration-300 hover:shadow-xl"
                  src={`https://www.youtube-nocookie.com/embed/${id}`}
                  title="Club video"
                  loading="lazy"
                  allowFullScreen
                />
              ))
              : photos.slice(0, 3).map((g, i) => (
                <Photo
                  key={g._id || i}
                  src={g.image}
                  alt="Match photo"
                  className="w-full aspect-video rounded-xl transition-transform duration-500 hover:scale-[1.02]"
                />
              ))}
          </div>
          <Link
            to="/gallery"
            className="mt-6 inline-block font-bold text-club-red hover:underline"
          >
            See the gallery →
          </Link>
        </Section>
      </Reveal>

      {/* PARTNERS */}
      {/* <Reveal>
        <Section title="Our partners">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {club.partners.map((p, i) => (
              <div
                key={p.name}
                style={{ animationDelay: `${i * 100}ms` }}
                className="gradient-border rounded-xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                {p.logo ? (
                  <img
                    src={p.logo}
                    alt={p.name}
                    loading="lazy"
                    className="mx-auto h-20 w-full object-contain"
                  />
                ) : (
                  <span className="flex h-20 items-center justify-center text-2xl font-bold text-[#71140B]">
                    {p.name}
                  </span>
                )}
                <p className="mt-3 text-sm font-semibold text-gray-600">{p.name}</p>
              </div>
            ))}
          </div>
        </Section>
      </Reveal> */}

      <Reveal>
  <Section title="Our partners">
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {club.partners.map((p, i) => (
        <div
          key={p.name || i}
          style={{ animationDelay: `${i * 100}ms` }}
          className="gradient-border partner-shine partner-glow group relative overflow-hidden rounded-2xl bg-white p-6 text-center transition-all duration-500 ease-out hover:-translate-y-2"
        >
          {/* Soft dotted texture */}
          <div
            aria-hidden="true"
            className="partner-dots pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-500 group-hover:opacity-100"
          />

          {/* Top gradient accent bar */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-club-red via-[#20A24A] to-club-red opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />

          {/* Logo / fallback */}
          <div className="relative z-10 flex h-20 items-center justify-center">
            {p.logo ? (
              <img
                src={p.logo}
                alt={p.name}
                loading="lazy"
                className="max-h-20 w-full object-contain transition-transform duration-500 ease-out group-hover:scale-110"
              />
            ) : (
              <span className="text-2xl font-extrabold tracking-tight text-[#71140B] transition-colors duration-300 group-hover:text-club-red">
                {p.name}
              </span>
            )}
          </div>

          {/* Partner name */}
          <p className="relative z-10 mt-3 text-sm font-semibold text-gray-600 transition-colors duration-300 group-hover:text-[#71140B]">
            {p.name}
          </p>

          {/* Bottom shimmer line */}
          <div
            aria-hidden="true"
            className="mx-auto mt-3 h-0.5 w-0 rounded-full bg-gradient-to-r from-club-red to-[#20A24A] transition-all duration-500 group-hover:w-12"
          />
        </div>
      ))}
    </div>
  </Section>
</Reveal>
    </div>
  );
};

export default Home;