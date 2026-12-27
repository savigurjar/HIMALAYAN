import { useState } from "react";
import { Link } from "react-router";
import { club, jerseys } from "../data/club";
import useGallery from "../hooks/useGallery";
import { Heading, Photo, Section } from "../components/ui";
import { CalendarButton, MatchList, MatchRow } from "../components/Matches";
import { played, upcoming } from "../data/matches";
import InstaFeed from "../components/InstaFeed";

const pill = "inline-block rounded-full border border-white px-6 py-2 font-bold hover:bg-white hover:text-club-red";

// one result at a time, chosen with the dots
const ResultSlider = () => {
  const list = played.slice(-3).reverse();
  const [index, setIndex] = useState(0);
  if (!list.length) return <p className="text-center text-gray-500">Results will appear after the first match.</p>;
  return (
    <div>
      <MatchRow match={list[index]} />
      <div className="mt-4 flex justify-center gap-2">
        {list.map((_, i) => (
          <button key={i} onClick={() => setIndex(i)} aria-label={`Result ${i + 1}`} className={`h-2.5 w-2.5 rounded-full ${i === index ? "bg-club-red" : "bg-gray-300"}`} />
        ))}
      </div>
    </div>
  );
};

const Home = () => {
  const photos = useGallery();

  return (
  <div className="bg-white text-gray-900">
    <h1 className="sr-only">{club.name}</h1>
    <Section>
      <InstaFeed limit={3} />
    </Section>

    <Section title="Latest results">
      <ResultSlider />
    </Section>

    <div className="bg-club-red text-white">
      <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
        <Photo src={club.playerPhoto} alt="Player photo" className="w-full aspect-[4/5] max-h-96 rounded-xl" />
        <div>
          <Heading light>About the club</Heading>
          <p className="mb-6">{club.about}</p>
          <Link to="/signup" className={pill}>Join us</Link>
        </div>
      </div>
    </div>

    <Section title="Upcoming fixtures">
      <MatchList list={upcoming.slice(0, 3)} empty="New fixtures will be announced soon." />
      <Link to="/fixtures" className="mt-6 inline-block font-bold text-club-red">View all fixtures →</Link>
    </Section>

    <Photo src={club.teamPhoto} alt="Team photo" className="w-full h-64 md:h-96" />

    <Section title="Shop merch">
      <div className="flex gap-4 overflow-x-auto snap-x pb-3">
        {jerseys.map((j) => (
          <Link key={j.name} to="/jersey" className="snap-start shrink-0 w-64 border border-gray-200 rounded-xl p-3 text-center">
            <Photo src={j.image} alt={j.name} className="w-full aspect-square rounded-lg" />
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
        {club.videos.length
          ? club.videos.slice(0, 3).map((id) => (
              <iframe key={id} className="w-full aspect-video rounded-xl" src={`https://www.youtube-nocookie.com/embed/${id}`} title="Club video" allowFullScreen />
            ))
          : photos.slice(0, 3).map((g, i) => <Photo key={i} src={g.image} alt="Match photo" className="w-full aspect-video rounded-xl" />)}
      </div>
      <Link to="/gallery" className="mt-6 inline-block font-bold text-club-red">See the gallery →</Link>
    </Section>

    <Section title="Our partners">
      <div className="grid sm:grid-cols-3 gap-4">
        {club.partners.map((p, i) => <div key={i} className="border border-gray-200 rounded-xl p-6 text-center text-gray-600">{p}</div>)}
      </div>
    </Section>
  </div>
  );
};

export default Home;
