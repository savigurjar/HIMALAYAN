import { useState } from "react";
import { Link } from "react-router";
import { club, jerseys } from "../data/club";
import useGallery from "../hooks/useGallery";
import { Heading, Photo, Section } from "../components/ui";
import { CalendarButton, MatchList, MatchRow } from "../components/Matches";
import { played, upcoming } from "../data/matches";
import InstaFeed from "../components/InstaFeed";
import PhotoSlider from "../components/PhotoSlider";

const pill =
  "inline-block rounded-full border border-white px-6 py-2 font-bold hover:bg-white hover:text-club-red transition-colors";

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
        .animate-fade-in-up { animation: fadeInUp 0.7s ease-out both; }
        .animate-fade-in    { animation: fadeIn 0.5s ease-out both; }
        .animate-slow-zoom  { animation: slowZoom 12s ease-in-out infinite alternate; }

        /* Gradient text: #EF3230 -> #20A24A -> white */
        .hero-gradient-text {
          background-image: linear-gradient(
            90deg,
            #EF3230 0%,
            #20A24A 50%,
            #ffffff 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
          animation: gradientShift 6s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-fade-in-up,
          .animate-fade-in,
          .animate-slow-zoom,
          .hero-gradient-text { animation: none; }
        }
      `}</style>

      <h1 className="sr-only">{club.name}</h1>

      {club.bannerImage && (
        <div className="relative w-full min-h-screen overflow-hidden">
          <img
            src={club.bannerImage}
            alt={`${club.name} banner`}
            className="absolute inset-0 w-full h-full object-cover animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70" />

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
          </div>
        </div>
      )}

      <Section>
        <InstaFeed limit={3} />
      </Section>

      <Section title="Latest results">
        <ResultSlider />
      </Section>

      {/* <div className="bg-club-red text-white">
        <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
          {club.playerPhotos?.length > 0 && (
            <PhotoSlider
              images={club.playerPhotos}
              alt={`${club.name ?? 'Club'} player photos`}
              className="w-full aspect-[4/5] max-h-96 rounded-xl overflow-hidden transition-transform duration-500 ease-out hover:scale-[1.02] will-change-transform"
            />
          )}

          <div>
            <Heading light>About the club</Heading>
            <p className="mb-6">{club.about}</p>
            <Link
              to="/signup"
              className={`${pill} inline-block transition-transform duration-300 ease-out hover:scale-105 will-change-transform`}
            >
              Join us
            </Link>
          </div>
        </div>
      </div> */}
      <section
  aria-labelledby="about-club-heading"
  className="relative overflow-hidden bg-gradient-to-br from-[#b30000] via-club-red to-[#7a0000] text-white"
>
  {/* Subtle hexagon / snow-mountain texture */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(circle_at_20%_20%,#fff_1px,transparent_1px),radial-gradient(circle_at_80%_0%,#fff_1.5px,transparent_1.5px)] [background-size:36px_36px]"
  />
  {/* Soft white glow behind the photo */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -left-24 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-white/10 blur-3xl"
  />

  <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:gap-14">
    {club.playerPhotos?.length > 0 && (
      <div className="group relative">
        {/* Offset frame */}
        <div
          aria-hidden="true"
          className="absolute -inset-2 rounded-2xl border border-white/25 transition-transform duration-500 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1"
        />
        <PhotoSlider
          images={club.playerPhotos}
          alt={`${club.name ?? 'Club'} player photos`}
          className="relative w-full aspect-[4/5] max-h-96 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/20 transition-transform duration-500 ease-out group-hover:scale-[1.02] will-change-transform"
        />
        {/* Bottom fade for legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 rounded-b-2xl bg-gradient-to-t from-black/45 to-transparent"
        />
      </div>
    )}

    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
        #ForTheFootballForTheKinnaur
      </p>

      <Heading light>
        <span id="about-club-heading">About the club</span>
      </Heading>

      <div
        aria-hidden="true"
        className="my-5 h-1 w-16 rounded-full bg-gradient-to-r from-green-600 via-white to-green-600"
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

        <a
          href="#programs"
          className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-semibold text-white/90 backdrop-blur-sm transition-colors duration-300 hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Explore programs
        </a>
      </div>
    </div>
  </div>
</section>

  <Section title="Shop merch">
  <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 -mx-1 px-1">
    {jerseys.map((j) => (
      <Link
        key={j.name}
        to="/jersey"
        className="group snap-start shrink-0 w-44 sm:w-52 rounded-xl border border-gray-200 p-2.5 text-center shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-club-red hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-club-red"
      >
        <div className="relative w-full aspect-square overflow-hidden rounded-lg flex items-center justify-center">
          <Photo
            src={j.image}
            alt={j.name}
            className="max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <span className="absolute left-1.5 top-1.5 rounded-full bg-club-red px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
            Official
          </span>
        </div>

        <p className="mt-2 text-sm font-bold leading-tight">{j.name}</p>
        <p className="mt-0.5 text-sm font-semibold text-club-red">{j.price}</p>

        <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-gray-700 transition-colors group-hover:text-club-red">
          View
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
        </span>
      </Link>
    ))}
  </div>
</Section>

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

      {/* {club.teamPhoto && (
        <div className="bg-club-red px-4 pt-8">
          <img src={club.teamPhoto} alt={`${club.name} team`} className="mx-auto block w-full max-w-6xl h-auto" />
        </div>
      )}  */}

      {club.teamPhoto && (
        <section className="bg-gradient-to-b from-club-red to-[#6e130b] text-white overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 pt-12">
            <div className="text-center mb-6">
              <h2 className="font-head font-bold uppercase text-4xl md:text-5xl">Our team</h2>
              {/* <p className="mt-2 text-white/80">{club.values.join(" · ")}</p> */}
              <Link to="/team" className={`${pill} mt-5`}>Meet the squad</Link>
            </div>
            <img
              src={club.teamPhoto}
              alt={`${club.name} team`}
              loading="lazy"
              className="block w-full h-auto"
            />
          </div>
        </section>
      )}

      <Section title="Shop merch">
        <div className="flex gap-4 overflow-x-auto snap-x pb-3">
          {jerseys.map((j) => (
            <Link
              key={j.name}
              to="/jersey"
              className="snap-start shrink-0 w-64 border border-gray-200 rounded-xl p-3 text-center hover:border-club-red hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <Photo
                src={j.image}
                alt={j.name}
                className="w-full aspect-square rounded-lg"
              />
              <p className="mt-3 font-bold">{j.name}</p>
              <p className="text-club-red">{j.price}</p>
            </Link>
          ))}
        </div>
      </Section>

      <div className="border-y border-gray-200 text-center px-4 py-12">
        <Heading>Get every fixture on your phone</Heading>
        <CalendarButton />
      </div>

      <Section title="Photos and videos">
        <div className="grid md:grid-cols-3 gap-4">
          {club.videos?.length
            ? club.videos
              .slice(0, 3)
              .map((id) => (
                <iframe
                  key={id}
                  className="w-full aspect-video rounded-xl transition-shadow duration-300 hover:shadow-xl"
                  src={`https://www.youtube-nocookie.com/embed/${id}`}
                  title="Club video"
                  loading="lazy"
                  allowFullScreen
                />
              ))
            : photos
              .slice(0, 3)
              .map((g, i) => (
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

      <Section title="Our partners">
        <div className="grid sm:grid-cols-3 gap-4">
          {club.partners.map((p, i) => (
            <div
              key={i}
              className="border border-gray-200 rounded-xl p-6 text-center text-gray-600 transition-all duration-300 hover:border-club-red hover:shadow-md hover:-translate-y-1"
            >
              {p}
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};

export default Home;