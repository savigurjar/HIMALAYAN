import { useState } from "react";
import { club } from "../data/club";
import { formatDate, upcoming } from "../data/matches";

const Crest = ({ src, name }) =>
  src ? <img src={src} alt="" className="h-14 w-14 md:h-16 md:w-16 object-contain shrink-0" />
    : <span className="h-14 w-14 md:h-16 md:w-16 shrink-0 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center font-head">{name.replace(/[^A-Za-z]/g, "").slice(0, 1)}</span>;

export const MatchRow = ({ match }) => (
  <div className="border-b border-gray-200 py-7 grid lg:grid-cols-[1fr_2.4fr_auto] gap-4 items-center text-center lg:text-left">
    <div className="text-sm">
      <p className="text-club-red font-semibold uppercase">{match.competition}</p>
      <p className="font-semibold">{formatDate(match.date)}</p>
      <p className="text-gray-500">{match.venue}</p>
    </div>
    <div className="grid grid-cols-[1fr_auto_auto_auto_1fr] items-center gap-2 md:gap-4 font-head uppercase md:text-lg">
      <span className="text-right">{club.name}</span>
      <Crest src={club.logo} name={club.name} />
      <span className="text-club-red text-2xl whitespace-nowrap">{match.score || "V / S"}</span>
      <Crest src={match.opponentLogo} name={match.opponent} />
      <span className="text-left">{match.opponent}</span>
    </div>
    {/* <span className={`justify-self-center rounded-full px-6 py-2 text-sm font-bold uppercase ${match.score ? "bg-club-red text-white" : "bg-club-red/20 text-club-red"}`}>
      {match.score ? "Full time" : "Coming soon"}
    </span> */}

        <div className="flex flex-col items-center gap-2">
      <span className={`rounded-full px-6 py-2 text-sm font-bold uppercase ${match.score ? "bg-club-red text-white" : "bg-club-red/20 text-club-red"}`}>
        {match.score ? "Full time" : "Coming soon"}
      </span>
      {match.aiffLink && (
        <a href={match.aiffLink} target="_blank" rel="noopener noreferrer" className="text-sm font-bold underline text-club-red">
          View on AIFF
        </a>
      )}
    </div>
  </div>
);

export const MatchList = ({ list, empty }) =>
  list.length ? list.map((m, i) => <MatchRow key={i} match={m} />) : <p className="text-gray-500 text-center py-8">{empty}</p>;

// list with the "League" drop-down used on the fixtures and results pages
export const FilteredMatches = ({ list, empty }) => {
  const [league, setLeague] = useState("");
  const leagues = [...new Set(list.map((m) => m.competition))];
  return (
    <div>
      <label className="flex justify-end items-center gap-3 font-bold uppercase text-sm">
        League:
        <select value={league} onChange={(e) => setLeague(e.target.value)} className="rounded-full border border-club-red text-club-red px-5 py-2 bg-white uppercase">
          <option value="">All competitions</option>
          {leagues.map((l) => <option key={l}>{l}</option>)}
        </select>
      </label>
      <MatchList list={league ? list.filter((m) => m.competition === league) : list} empty={empty} />
    </div>
  );
};

// downloads upcoming matches that have a date as a calendar file
export const CalendarButton = () => {
  const dated = upcoming.filter((m) => m.date);
  const download = () => {
    const stamp = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
    const text = (s) => s.replace(/[\\;,]/g, "\\$&");
    const events = dated.flatMap((m, i) => [
      "BEGIN:VEVENT",
      `UID:match-${i}-${stamp(new Date(m.date))}`,
      `DTSTAMP:${stamp(new Date())}`,
      `DTSTART:${stamp(new Date(m.date))}`,
      "DURATION:PT2H",
      `SUMMARY:${text(`${club.name} vs ${m.opponent}`)}`,
      `LOCATION:${text(m.venue)}`,
      "END:VEVENT",
    ]);
    const file = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//club//fixtures//EN", ...events, "END:VCALENDAR"].join("\r\n");
    const url = URL.createObjectURL(new Blob([file], { type: "text/calendar" }));
    Object.assign(document.createElement("a"), { href: url, download: "fixtures.ics" }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <button onClick={download} disabled={!dated.length} className="rounded-full bg-club-red text-white font-bold px-6 py-3 disabled:opacity-50">
      {dated.length ? "Add fixtures to calendar" : "Calendar available once dates are set"}
    </button>
  );
};
