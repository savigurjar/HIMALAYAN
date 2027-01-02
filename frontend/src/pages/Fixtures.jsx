import { CalendarButton, FilteredMatches } from "../components/Matches";
// import { upcoming } from "../data/matches";
import useMatches from "../data/matches";

const Fixtures = () => {
  const { upcoming, loading } = useMatches();

  return (
  <main className="bg-white text-gray-900 min-h-screen">
    <section className="relative overflow-hidden bg-gradient-to-br from-club-red via-[#8f180f] to-[#6e130b] text-white">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_20%,#20A24A_0,transparent_45%),radial-gradient(circle_at_80%_0%,#ffffff_0,transparent_40%)]" />
      <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-24 text-center">
        <p className="font-head uppercase text-[10px] sm:text-xs tracking-[0.12em] sm:tracking-[0.35em] break-words text-white/80">#ForTheFootballForTheKinnaur</p>
        <h1 className="mt-4 text-4xl md:text-6xl font-extrabold">Upcoming fixtures</h1>
        <p className="mx-auto mt-5 max-w-2xl text-white/85 text-lg">Match dates, venues and opponents for Himalayan FC Kinnaur.</p>
      </div>
      <div className="absolute -bottom-1 left-0 right-0 h-10 bg-white [clip-path:polygon(0_100%,100%_0,100%_100%)]" />
    </section>

    <div className="max-w-6xl mx-auto px-4 py-8 md:py-12 space-y-8">
      <FilteredMatches list={upcoming} empty={loading ? "Loading..." : "New fixtures will be announced soon."} />
      <div className="text-center">
        <CalendarButton />
      </div>
    </div>
  </main>
);}

export default Fixtures;